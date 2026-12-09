-- anti-cheat: replaying submit_quiz could farm unlimited XP; cap total daily XP counted from quiz submissions at 1500
CREATE OR REPLACE FUNCTION public.submit_quiz(p_player uuid, p_mode text, p_answers jsonb)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare q record; a text; correct int := 0; total int := 0; gained int := 0;
  r numeric; rate int; ra int; dr numeric := 0; p numeric; k numeric; ok bool; isnew bool;
begin
  select rating, rated_answers into rate, ra from players where id=p_player;
  if rate is null then return 0; end if;
  r := rate;
  for q in select id, mode, payload from quiz_questions where mode = p_mode loop
    a := p_answers ->> q.id;
    if a is not null then
      total := total + 1; ok := (a = (q.payload ->> 'answer'));
      if ok then correct := correct + 1; end if;
      insert into player_seen(player_id,qid) values (p_player,q.id) on conflict do nothing;
      isnew := found;
      if isnew then
        p := 1/(1+power(10, (_qrating(q.mode, q.payload->>'diff') - r)/400.0));
        k := case when ra < 50 then 24 else 12 end;
        dr := dr + k*((case when ok then 1 else 0 end) - p);
        r := r + k*((case when ok then 1 else 0 end) - p);
        ra := ra + 1;
      end if;
    end if;
  end loop;
  if total = 0 then return 0; end if;
  gained := correct * 10 + (case when correct = total then 25 else 0 end);
  gained := least(gained, greatest(0, 1500 - coalesce((select xp from activity where player_id=p_player and day=_today()),0)));
  update players set
    xp = xp + gained, level = 1 + (xp + gained) / 100,
    quizzes_played = quizzes_played + 1, correct_answers = correct_answers + correct, total_answers = total_answers + total,
    rating = greatest(100, round(r)::int), rating_peak = greatest(rating_peak, round(r)::int), rated_answers = ra,
    last_seen = now()
  where id = p_player;
  insert into scores (player_id, mode, score, detail) values (p_player, p_mode, gained, jsonb_build_object('correct', correct, 'total', total));
  return gained;
end $function$;

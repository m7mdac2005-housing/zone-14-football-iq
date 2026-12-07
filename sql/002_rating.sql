-- Fair rating (Elo-style). First attempt per question only; question difficulty and player rating both matter.
alter table players add column if not exists rating int not null default 1000;
alter table players add column if not exists rating_peak int not null default 1000;
alter table players add column if not exists rated_answers int not null default 0;
grant select (rating, rating_peak, rated_answers) on players to anon, authenticated;
create table if not exists player_seen (player_id uuid not null references players(id) on delete cascade, qid text not null, primary key(player_id,qid));
alter table player_seen enable row level security;

create or replace function _qrating(p_mode text, p_diff text) returns int language sql immutable as $$
 select case when p_mode='tactical' then 1250 else case p_diff when '1' then 700 when '2' then 900 when '3' then 1100 when '4' then 1300 else 1000 end end $$;

create or replace function submit_quiz(p_player uuid, p_mode text, p_answers jsonb) returns integer
language plpgsql security definer set search_path to 'public' as $$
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
  update players set
    xp = xp + gained, level = 1 + (xp + gained) / 100,
    quizzes_played = quizzes_played + 1, correct_answers = correct_answers + correct, total_answers = total_answers + total,
    rating = greatest(100, round(r)::int), rating_peak = greatest(rating_peak, round(r)::int), rated_answers = ra,
    last_seen = now()
  where id = p_player;
  insert into scores (player_id, mode, score, detail) values (p_player, p_mode, gained, jsonb_build_object('correct', correct, 'total', total));
  return gained;
end $$;

drop function if exists login(text,text);
create function login(p_username text, p_pin text)
returns table(id uuid, username text, xp integer, level integer, wins integer, losses integer, draws integer, best_streak integer, quizzes_played integer, tactical_played integer, correct_answers integer, total_answers integer, rating integer)
language plpgsql security definer set search_path to 'public','extensions' as $$
begin
  return query select p.id, p.username, p.xp, p.level, p.wins, p.losses, p.draws, p.best_streak, p.quizzes_played, p.tactical_played, p.correct_answers, p.total_answers, p.rating
  from players p where p.username = trim(p_username) and p.pin_hash = crypt(p_pin, p.pin_hash);
  update players set last_seen = now() where players.username = trim(p_username);
end $$;
grant execute on function login(text,text) to anon, authenticated;

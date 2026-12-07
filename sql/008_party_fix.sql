CREATE OR REPLACE FUNCTION public._party_advance(m party_rooms)
 RETURNS party_rooms
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare s jsonb := m.state; n double precision := _duel_now(); cur int; qs double precision; ra double precision; i int;
  np int; na int; tot int; r record; rk int; gx int;
begin
  if m.status <> 'playing' then return m; end if;
  np := jsonb_array_length(s->'players'); tot := jsonb_array_length(s->'qids');
  for i in 1..30 loop
    cur := (s->>'cur')::int; qs := (s->>'q_start')::double precision; ra := nullif(s->>'reveal_at','')::double precision;
    if ra is null then
      select count(*) into na from jsonb_object_keys(coalesce(s->'ans'->cur::text,'{}'::jsonb));
      if na >= np and n >= qs then ra := n;
      elsif n >= qs+16 then ra := qs+16; end if;
      if ra is not null then s := jsonb_set(s,'{reveal_at}',to_jsonb(ra)); end if;
    end if;
    exit when ra is null;
    exit when n < ra + 3.5;
    cur := cur + 1;
    if cur >= tot then
      s := jsonb_set(s,'{cur}',to_jsonb(cur)); s := jsonb_set(s,'{reveal_at}','null'::jsonb);
      m.status := 'done'; rk := 0; s := jsonb_set(s,'{xp}',coalesce(s->'xp','{}'::jsonb));
      for r in select (p->>'id')::uuid pid, coalesce((s->'score'->>(p->>'id'))::int,0) sc, coalesce((s->'correct'->>(p->>'id'))::int,0) cc
               from jsonb_array_elements(s->'players') p order by 2 desc, 3 desc loop
        rk := rk + 1;
        gx := r.cc*5 + case when rk=1 then 30 when rk*2<=np then 15 else 10 end;
        s := jsonb_set(s,array['xp',r.pid::text],to_jsonb(gx),true);
        update players set xp=players.xp+gx, level=1+(players.xp+gx)/100, correct_answers=correct_answers+r.cc, total_answers=total_answers+tot,
          wins=wins+(case when rk=1 then 1 else 0 end), losses=losses+(case when rk>1 then 1 else 0 end), last_seen=now() where id=r.pid;
        perform _log(r.pid, tot, r.cc, 1, case when rk=1 then 1 else 0 end, 0, gx);
      end loop;
      exit;
    end if;
    s := jsonb_set(s,'{cur}',to_jsonb(cur)); s := jsonb_set(s,'{q_start}',to_jsonb(ra+3.5)); s := jsonb_set(s,'{reveal_at}','null'::jsonb);
  end loop;
  m.state := s; m.updated_at := now();
  update party_rooms set state=m.state, status=m.status, updated_at=m.updated_at where code=m.code;
  return m;
end $function$;

-- ZONE 14 IQ party rooms: 2-8 players, host-chosen category/level/count, live ranking. RPC-only access.
create table if not exists party_rooms(
  code text primary key, host uuid not null, status text not null default 'waiting',
  state jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table party_rooms enable row level security;
revoke all on party_rooms from anon, authenticated;

create or replace function _party_advance(m party_rooms) returns party_rooms language plpgsql security definer set search_path=public as $$
declare s jsonb := m.state; n double precision := _duel_now(); cur int; qs double precision; ra double precision; i int;
  np int; na int; tot int; r record; rk int; xp int;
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
      m.status := 'done'; rk := 0;
      for r in select (p->>'id')::uuid pid, coalesce((s->'score'->>(p->>'id'))::int,0) sc, coalesce((s->'correct'->>(p->>'id'))::int,0) cc
               from jsonb_array_elements(s->'players') p order by 2 desc, 3 desc loop
        rk := rk + 1;
        xp := r.cc*5 + case when rk=1 then 30 when rk*2<=np then 15 else 10 end;
        s := jsonb_set(s,array['xp',r.pid::text],to_jsonb(xp),true);
        update players set xp=players.xp+xp, level=1+(players.xp+xp)/100, correct_answers=correct_answers+r.cc, total_answers=total_answers+tot,
          wins=wins+(case when rk=1 then 1 else 0 end), losses=losses+(case when rk>1 then 1 else 0 end), last_seen=now() where id=r.pid;
        perform _log(r.pid, tot, r.cc, 1, case when rk=1 then 1 else 0 end, 0, xp);
      end loop;
      exit;
    end if;
    s := jsonb_set(s,'{cur}',to_jsonb(cur)); s := jsonb_set(s,'{q_start}',to_jsonb(ra+3.5)); s := jsonb_set(s,'{reveal_at}','null'::jsonb);
  end loop;
  m.state := s; m.updated_at := now();
  update party_rooms set state=m.state, status=m.status, updated_at=m.updated_at where code=m.code;
  return m;
end $$;

create or replace function party_create(p_player uuid, p_cat text, p_diff int, p_count int, p_max int) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text; ids text[]; cnt int; mx int; nt int; nq int;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  cnt := least(20,greatest(3,coalesce(p_count,10))); mx := least(8,greatest(2,coalesce(p_max,4)));
  delete from party_rooms where created_at < now()-interval '1 day';
  if p_cat='tactical' then
    select array_agg(id) into ids from (select id from quiz_questions where mode='tactical' order by random() limit cnt) x;
  elsif p_cat='mixed' or p_cat is null then
    nt := greatest(1, cnt/4); nq := cnt-nt;
    select array_agg(id order by random()) into ids from (
      (select id from quiz_questions where mode='quiz' and (coalesce(p_diff,0)=0 or (payload->>'diff')::int=p_diff) order by random() limit nq)
      union all (select id from quiz_questions where mode='tactical' order by random() limit nt)) x;
  else
    select array_agg(id) into ids from (select id from quiz_questions where mode='quiz' and payload->>'cat'=p_cat
      and (coalesce(p_diff,0)=0 or (payload->>'diff')::int=p_diff) order by random() limit cnt) x;
  end if;
  if ids is null or array_length(ids,1) < 3 then
    select array_agg(id) into ids from (select id from quiz_questions where mode='quiz' and (p_cat='mixed' or payload->>'cat'=p_cat) order by random() limit cnt) x;
  end if;
  if ids is null or array_length(ids,1) < 3 then raise exception 'no_questions'; end if;
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into party_rooms(code,host,status,state) values (c,p_player,'waiting',
        jsonb_build_object('qids',to_jsonb(ids),'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,'score','{}'::jsonb,'correct','{}'::jsonb,
          'max',mx,'cat',coalesce(p_cat,'mixed'),'diff',coalesce(p_diff,0),
          'players',jsonb_build_array(jsonb_build_object('id',p_player,'name',nm))));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;

create or replace function party_join(p_player uuid, p_code text) returns text language plpgsql security definer set search_path=public as $$
declare m party_rooms; nm text;
begin
  select username into nm from players where id=p_player; if nm is null then return 'no_player'; end if;
  select * into m from party_rooms where code=upper(trim(p_code)) for update;
  if not found then return 'not_found'; end if;
  if exists (select 1 from jsonb_array_elements(m.state->'players') p where p->>'id'=p_player::text) then return 'ok'; end if;
  if m.status<>'waiting' then return 'started'; end if;
  if jsonb_array_length(m.state->'players') >= (m.state->>'max')::int then return 'full'; end if;
  update party_rooms set state=jsonb_set(state,'{players}',(state->'players') || jsonb_build_array(jsonb_build_object('id',p_player,'name',nm))), updated_at=now() where code=m.code;
  return 'ok';
end $$;

create or replace function party_start(p_player uuid, p_code text) returns text language plpgsql security definer set search_path=public as $$
declare m party_rooms;
begin
  select * into m from party_rooms where code=upper(trim(p_code)) for update;
  if not found then return 'not_found'; end if;
  if m.host<>p_player then return 'not_host'; end if;
  if m.status<>'waiting' then return 'ok'; end if;
  if jsonb_array_length(m.state->'players') < 2 then return 'need_players'; end if;
  update party_rooms set status='playing', updated_at=now(), state=state || jsonb_build_object('q_start',_duel_now()+4) where code=m.code;
  return 'ok';
end $$;

create or replace function party_answer(p_player uuid, p_code text, p_idx int, p_ans text) returns jsonb language plpgsql security definer set search_path=public as $$
declare m party_rooms; s jsonb; cur int; qs double precision; n double precision := _duel_now(); qid text; right_ans text; ok bool; ms int; pts int; pid text := p_player::text;
begin
  select * into m from party_rooms where code=upper(trim(p_code)) for update;
  if not found or m.status<>'playing' then return jsonb_build_object('err','not_playing'); end if;
  if not exists (select 1 from jsonb_array_elements(m.state->'players') p where p->>'id'=pid) then return jsonb_build_object('err','not_member'); end if;
  m := _party_advance(m); s := m.state;
  if m.status<>'playing' then return jsonb_build_object('err','not_playing'); end if;
  cur := (s->>'cur')::int; qs := (s->>'q_start')::double precision;
  if p_idx<>cur or n<qs or nullif(s->>'reveal_at','') is not null or (s->'ans'->cur::text->pid) is not null then return jsonb_build_object('err','late'); end if;
  qid := s->'qids'->>cur;
  select payload->>'answer' into right_ans from quiz_questions where id=qid;
  ok := (p_ans = right_ans);
  ms := least(15000, greatest(0, round((n-qs)*1000)::int));
  pts := case when ok then 100 + round(50*(1 - ms/15000.0))::int else 0 end;
  s := jsonb_set(s,'{ans}', coalesce(s->'ans','{}'::jsonb) || jsonb_build_object(cur::text, coalesce(s->'ans'->cur::text,'{}'::jsonb) || jsonb_build_object(pid, jsonb_build_object('a',p_ans,'ms',ms,'pts',pts,'ok',ok))));
  s := jsonb_set(s,array['score',pid],to_jsonb(coalesce((s->'score'->>pid)::int,0)+pts),true);
  s := jsonb_set(s,array['correct',pid],to_jsonb(coalesce((s->'correct'->>pid)::int,0)+(case when ok then 1 else 0 end)),true);
  if (select count(*) from jsonb_object_keys(s->'ans'->cur::text)) >= jsonb_array_length(s->'players') then
    s := jsonb_set(s,'{reveal_at}',to_jsonb(n));
  end if;
  update party_rooms set state=s, updated_at=now() where code=m.code;
  return jsonb_build_object('ok',true);
end $$;

create or replace function party_state(p_player uuid, p_code text) returns jsonb language plpgsql security definer set search_path=public as $$
declare m party_rooms; s jsonb; cur int; out jsonb; ra double precision; pid text := p_player::text; qid text; board jsonb;
begin
  select * into m from party_rooms where code=upper(trim(p_code)) for update;
  if not found then return jsonb_build_object('err','not_found'); end if;
  if not exists (select 1 from jsonb_array_elements(m.state->'players') p where p->>'id'=pid) then return jsonb_build_object('err','not_member'); end if;
  m := _party_advance(m); s := m.state; cur := (s->>'cur')::int; ra := nullif(s->>'reveal_at','')::double precision;
  select coalesce(jsonb_agg(jsonb_build_object('id',p->>'id','name',p->>'name','score',coalesce((s->'score'->>(p->>'id'))::int,0),
     'correct',coalesce((s->'correct'->>(p->>'id'))::int,0),'xp',s->'xp'->(p->>'id'),
     'answered',case when m.status='playing' and cur<jsonb_array_length(s->'qids') then (s->'ans'->cur::text->(p->>'id')) is not null else false end)
     order by coalesce((s->'score'->>(p->>'id'))::int,0) desc, ord),'[]'::jsonb) into board from jsonb_array_elements(s->'players') with ordinality as t(p,ord);
  out := jsonb_build_object('status',m.status,'now',_duel_now(),'you',pid,'host',m.host::text,'code',m.code,'max',s->'max','cat',s->'cat','diff',s->'diff',
    'qids',s->'qids','cur',cur,'q_start',s->'q_start','reveal_at',s->'reveal_at','board',board);
  if m.status='playing' and cur<jsonb_array_length(s->'qids') then
    out := out || jsonb_build_object('me_ans',(s->'ans'->cur::text->pid) is not null);
    if ra is not null then
      qid := s->'qids'->>cur;
      out := out || jsonb_build_object('correct',(select payload->>'answer' from quiz_questions where id=qid),'reveal',s->'ans'->cur::text);
    end if;
  end if;
  return out;
end $$;

revoke all on function party_create(uuid,text,int,int,int), party_join(uuid,text), party_start(uuid,text), party_answer(uuid,text,int,text), party_state(uuid,text) from public;
grant execute on function party_create(uuid,text,int,int,int), party_join(uuid,text), party_start(uuid,text), party_answer(uuid,text,int,text), party_state(uuid,text) to anon, authenticated;
revoke all on function _party_advance(party_rooms) from public, anon, authenticated;

-- ZONE 14 IQ - auth step 1 (part b): token-taking twins of the 22 id-taking functions.
-- Generated from the LIVE definitions (pg_get_functiondef) so it matches what is actually running.
-- Additive only: the originals stay and keep working until the new client is out, then sql/029 drops them.

create or replace function public.claim_mission_v2(p_token text, p_key text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); w date := _weekstart(_today()); g jsonb; it jsonb;
begin
  g := get_missions(v_player);
  select e into it from jsonb_array_elements(g->'missions') e where e->>'key'=p_key;
  if it is null then return jsonb_build_object('err','unknown'); end if;
  if (it->>'progress')::int < (it->>'target')::int then return jsonb_build_object('err','not_done'); end if;
  begin insert into mission_claims(player_id,week,mission) values (v_player,w,p_key);
  exception when unique_violation then return jsonb_build_object('err','claimed'); end;
  update players set xp=xp+(it->>'reward')::int, level=1+(xp+(it->>'reward')::int)/100 where id=v_player;
  perform _log(v_player,0,0,0,0,0,(it->>'reward')::int);
  return jsonb_build_object('ok',true,'reward',(it->>'reward')::int);
end $function$;
revoke all on function public.claim_mission_v2(text, text) from public;
grant execute on function public.claim_mission_v2(text, text) to anon, authenticated;

create or replace function public.create_bot_duel_v2(p_token text, p_level integer DEFAULT 2)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text; bot uuid;
begin
  select username into nm from players where id=v_player; if nm is null then raise exception 'no_player'; end if;
  select id into bot from players where username='zone14_bot';
  qa := _pick_q(v_player,5,0,null);
  select array_agg(id) into ta from (select id from quiz_questions where mode='tactical' order by random() limit 2) x;
  ids := to_jsonb(array[qa[1],qa[2],ta[1],qa[3],qa[4],ta[2],qa[5]]);
  loop
    c := ''; for i in 1..5 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into matches(code,host,guest,status,state) values (c,v_player,bot,'playing',
        jsonb_build_object('qids',ids,'cur',0,'q_start',_duel_now()+4,'reveal_at',null,'ans','{}'::jsonb,
          'sh',0,'sg',0,'ch',0,'cg',0,'nh',nm,'ng','ZONE Bot','bot','true','bl',least(3,greatest(1,coalesce(p_level,2)))::text));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $function$;
revoke all on function public.create_bot_duel_v2(text, integer) from public;
grant execute on function public.create_bot_duel_v2(text, integer) to anon, authenticated;

create or replace function public.create_duel_v2(p_token text)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text;
begin
  select username into nm from players where id=v_player; if nm is null then raise exception 'no_player'; end if;
  delete from matches where status='waiting' and created_at < now()-interval '30 minutes';
  delete from matches where created_at < now()-interval '3 days';
  qa := _pick_q(v_player,5,0,null);
  select array_agg(id) into ta from (select id from quiz_questions where mode='tactical' order by random() limit 2) x;
  ids := to_jsonb(array[qa[1],qa[2],ta[1],qa[3],qa[4],ta[2],qa[5]]);
  loop
    c := ''; for i in 1..5 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into matches(code,host,status,state) values (c,v_player,'waiting',
        jsonb_build_object('qids',ids,'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,
          'sh',0,'sg',0,'ch',0,'cg',0,'nh',nm,'ng',null));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $function$;
revoke all on function public.create_duel_v2(text) from public;
grant execute on function public.create_duel_v2(text) to anon, authenticated;

create or replace function public.create_duel_ex_v2(p_token text, p_cat text, p_diff integer)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text;
begin
  select username into nm from players where id=v_player; if nm is null then raise exception 'no_player'; end if;
  delete from matches where status='waiting' and created_at < now()-interval '30 minutes';
  delete from matches where created_at < now()-interval '3 days';
  qa := _pick_q(v_player,5,coalesce(p_diff,0),p_cat);
  select array_agg(id) into ta from (select id from quiz_questions where mode='tactical' order by random() limit 2) x;
  ids := to_jsonb(array[qa[1],qa[2],ta[1],qa[3],qa[4],ta[2],qa[5]]);
  loop
    c := ''; for i in 1..5 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into matches(code,host,status,state) values (c,v_player,'waiting',
        jsonb_build_object('qids',ids,'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,
          'sh',0,'sg',0,'ch',0,'cg',0,'nh',nm,'ng',null,'cat',coalesce(p_cat,'mixed'),'diff',coalesce(p_diff,0)));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $function$;
revoke all on function public.create_duel_ex_v2(text, text, integer) from public;
grant execute on function public.create_duel_ex_v2(text, text, integer) to anon, authenticated;

create or replace function public.daily_status_v2(p_token text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare v_player uuid := _auth(p_token);
begin
 return (
select coalesce((select jsonb_build_object('done',true,'correct',correct,'total',total,'score',score,'xp',xp) from daily_results where player_id=v_player and day=_today()), jsonb_build_object('done',false))
 );
end $function$;
revoke all on function public.daily_status_v2(text) from public;
grant execute on function public.daily_status_v2(text) to anon, authenticated;

create or replace function public.duel_answer_v2(p_token text, p_code text, p_idx integer, p_ans text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m matches; s jsonb; side text; cur int; qs double precision; n double precision := _duel_now();
  qid text; right_ans text; ok bool; ms int; pts int;
begin
  select * into m from matches where code=upper(trim(p_code)) for update;
  if not found or m.status<>'playing' then return jsonb_build_object('err','not_playing'); end if;
  side := case when m.host=v_player then 'h' when m.guest=v_player then 'g' else null end;
  if side is null then return jsonb_build_object('err','not_member'); end if;
  m := _duel_advance(m); s := m.state;
  if m.status<>'playing' then return jsonb_build_object('err','not_playing'); end if;
  cur := (s->>'cur')::int; qs := (s->>'q_start')::double precision;
  if p_idx<>cur or n<qs or nullif(s->>'reveal_at','') is not null or (s->'ans'->cur::text->side) is not null then
    return jsonb_build_object('err','late'); end if;
  qid := s->'qids'->>cur;
  select payload->>'answer' into right_ans from quiz_questions where id=qid;
  ok := (p_ans = right_ans);
  ms := least(15000, greatest(0, round((n-qs)*1000)::int));
  pts := case when ok then 100 + round(50*(1 - ms/15000.0))::int else 0 end;
  s := jsonb_set(s,'{ans}', coalesce(s->'ans','{}'::jsonb) || jsonb_build_object(cur::text, coalesce(s->'ans'->cur::text,'{}'::jsonb) || jsonb_build_object(side, jsonb_build_object('a',p_ans,'ms',ms,'pts',pts,'ok',ok))));
  if side='h' then s := s || jsonb_build_object('sh',(s->>'sh')::int+pts,'ch',(s->>'ch')::int+(case when ok then 1 else 0 end));
  else s := s || jsonb_build_object('sg',(s->>'sg')::int+pts,'cg',(s->>'cg')::int+(case when ok then 1 else 0 end)); end if;
  if (s->'ans'->cur::text->'h') is not null and (s->'ans'->cur::text->'g') is not null then
    s := jsonb_set(s,'{reveal_at}',to_jsonb(n));
  end if;
  update matches set state=s, updated_at=now() where id=m.id;
  return jsonb_build_object('ok',true);
end $function$;
revoke all on function public.duel_answer_v2(text, text, integer, text) from public;
grant execute on function public.duel_answer_v2(text, text, integer, text) to anon, authenticated;

create or replace function public.duel_state_v2(p_token text, p_code text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m matches; s jsonb; side text; cur int; out jsonb; ra double precision; rev jsonb := null; qid text;
begin
  select * into m from matches where code=upper(trim(p_code)) for update;
  if not found then return jsonb_build_object('err','not_found'); end if;
  side := case when m.host=v_player then 'h' when m.guest=v_player then 'g' else null end;
  if side is null then return jsonb_build_object('err','not_member'); end if;
  m := _duel_advance(m); s := m.state; cur := (s->>'cur')::int;
  ra := nullif(s->>'reveal_at','')::double precision;
  out := jsonb_build_object('status',m.status,'now',_duel_now(),'you',side,'code',m.code,'nh',s->>'nh','ng',s->>'ng',
    'qids',s->'qids','cur',cur,'q_start',s->'q_start','reveal_at',s->'reveal_at','sh',s->'sh','sg',s->'sg','ch',s->'ch','cg',s->'cg');
  if m.status='playing' and cur<jsonb_array_length(s->'qids') then
    out := out || jsonb_build_object('me_ans',(s->'ans'->cur::text->side) is not null,
                                     'op_ans',(s->'ans'->cur::text->(case when side='h' then 'g' else 'h' end)) is not null);
    if ra is not null then
      qid := s->'qids'->>cur;
      out := out || jsonb_build_object('correct',(select payload->>'answer' from quiz_questions where id=qid),
                                       'reveal',s->'ans'->cur::text);
    end if;
  end if;
  if m.status='done' then out := out || jsonb_build_object('xh',s->'xh','xg',s->'xg','dh',s->'dh','dg',s->'dg'); end if;
  return out;
end $function$;
revoke all on function public.duel_state_v2(text, text) from public;
grant execute on function public.duel_state_v2(text, text) to anon, authenticated;

create or replace function public.get_missions_v2(p_token text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); w date := _weekstart(_today()); a record; out jsonb := '[]'::jsonb; m record; v int;
begin
  select coalesce(sum(answers),0) answers, coalesce(sum(correct),0) correct, coalesce(sum(duels),0) duels, coalesce(sum(duel_wins),0) duel_wins, coalesce(sum(daily),0) daily
    into a from activity where player_id=v_player and day>=w and day<w+7;
  for m in select * from _missions() loop
    v := case m.kind when 'answers' then a.answers when 'correct' then a.correct when 'duels' then a.duels when 'duel_wins' then a.duel_wins else a.daily end;
    out := out || jsonb_build_object('key',m.key,'target',m.target,'reward',m.reward,'progress',least(v,m.target),
       'claimed', exists(select 1 from mission_claims where player_id=v_player and week=w and mission=m.key));
  end loop;
  return jsonb_build_object('week',w,'ends',w+7,'missions',out);
end $function$;
revoke all on function public.get_missions_v2(text) from public;
grant execute on function public.get_missions_v2(text) to anon, authenticated;

create or replace function public.join_duel_v2(p_token text, p_code text)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m matches; nm text;
begin
  select username into nm from players where id=v_player; if nm is null then return 'no_player'; end if;
  select * into m from matches where code=upper(trim(p_code)) for update;
  if not found then return 'not_found'; end if;
  if m.host=v_player then return 'own'; end if;
  if m.status<>'waiting' then return 'taken'; end if;
  update matches set guest=v_player, status='playing', updated_at=now(),
    state = state || jsonb_build_object('ng',nm,'q_start',_duel_now()+4) where id=m.id;
  return 'ok';
end $function$;
revoke all on function public.join_duel_v2(text, text) from public;
grant execute on function public.join_duel_v2(text, text) to anon, authenticated;

create or replace function public.league_board_v2(p_token text, p_code text, p_period text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); c text := upper(trim(coalesce(p_code,''))); l leagues; since date; rows jsonb;
begin
  if not exists(select 1 from league_members where code=c and player_id=v_player) then raise exception 'not_member'; end if;
  select * into l from leagues where code=c;
  since := case when p_period='month' then date_trunc('month', _today())::date else _weekstart(_today()) end;
  select coalesce(jsonb_agg(jsonb_build_object('username',u,'xp',x,'rating',r) order by x desc, r desc, u),'[]'::jsonb) into rows from (
    select p.username u, coalesce((select sum(a.xp) from activity a where a.player_id=p.id and a.day >= since),0)::bigint x, p.rating r
    from league_members m join players p on p.id=m.player_id where m.code=c) t;
  return jsonb_build_object('code',l.code,'name',l.name,'period',case when p_period='month' then 'month' else 'week' end,'rows',rows);
end $function$;
revoke all on function public.league_board_v2(text, text, text) from public;
grant execute on function public.league_board_v2(text, text, text) to anon, authenticated;

create or replace function public.league_create_v2(p_token text, p_name text)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text := trim(coalesce(p_name,''));
begin
  if not exists(select 1 from players where id=v_player) then raise exception 'no_player'; end if;
  if char_length(nm) < 2 or char_length(nm) > 24 then raise exception 'bad_name'; end if;
  if (select count(*) from league_members where player_id=v_player) >= 5 then raise exception 'too_many'; end if;
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into leagues(code,name,owner) values (c,nm,v_player);
      insert into league_members(code,player_id) values (c,v_player);
      return c;
    exception when unique_violation then null; end;
  end loop;
end $function$;
revoke all on function public.league_create_v2(text, text) from public;
grant execute on function public.league_create_v2(text, text) to anon, authenticated;

create or replace function public.league_join_v2(p_token text, p_code text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); l leagues; c text := upper(trim(coalesce(p_code,'')));
begin
  if not exists(select 1 from players where id=v_player) then raise exception 'no_player'; end if;
  select * into l from leagues where code=c; if l.code is null then raise exception 'no_league'; end if;
  if exists(select 1 from league_members where code=c and player_id=v_player) then return jsonb_build_object('code',l.code,'name',l.name); end if;
  if (select count(*) from league_members where player_id=v_player) >= 5 then raise exception 'too_many'; end if;
  if (select count(*) from league_members where code=c) >= 30 then raise exception 'full'; end if;
  insert into league_members(code,player_id) values (c,v_player);
  return jsonb_build_object('code',l.code,'name',l.name);
end $function$;
revoke all on function public.league_join_v2(text, text) from public;
grant execute on function public.league_join_v2(text, text) to anon, authenticated;

create or replace function public.league_leave_v2(p_token text, p_code text)
returns boolean
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare v_player uuid := _auth(p_token);
begin
  delete from league_members where player_id=v_player and code=upper(trim(coalesce(p_code,'')));
  delete from leagues where code=upper(trim(coalesce(p_code,''))) and not exists(select 1 from league_members where code=leagues.code);
  return true;
end $function$;
revoke all on function public.league_leave_v2(text, text) from public;
grant execute on function public.league_leave_v2(text, text) to anon, authenticated;

create or replace function public.league_my_v2(p_token text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare v_player uuid := _auth(p_token);
begin
 return (
select coalesce(jsonb_agg(jsonb_build_object('code',l.code,'name',l.name,'members',(select count(*) from league_members x where x.code=l.code)) order by m.joined_at),'[]'::jsonb)
  from league_members m join leagues l on l.code=m.code where m.player_id=v_player
 );
end $function$;
revoke all on function public.league_my_v2(text) from public;
grant execute on function public.league_my_v2(text) to anon, authenticated;

create or replace function public.party_answer_v2(p_token text, p_code text, p_idx integer, p_ans text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m party_rooms; s jsonb; cur int; qs double precision; n double precision := _duel_now(); qid text; right_ans text; ok bool; ms int; pts int; pid text := v_player::text;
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
end $function$;
revoke all on function public.party_answer_v2(text, text, integer, text) from public;
grant execute on function public.party_answer_v2(text, text, integer, text) to anon, authenticated;

create or replace function public.party_create_v2(p_token text, p_cat text, p_diff integer, p_count integer, p_max integer)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); cats text[]; qc text; c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text; ids text[]; cnt int; mx int; nt int; nq int;
begin
  select username into nm from players where id=v_player; if nm is null then raise exception 'no_player'; end if;
  cnt := least(20,greatest(3,coalesce(p_count,10))); mx := least(8,greatest(2,coalesce(p_max,4)));
  delete from party_rooms where created_at < now()-interval '1 day';
  cats := string_to_array(coalesce(p_cat,'mixed'),',');
  if p_cat='tactical' then
    select array_agg(id) into ids from (select id from quiz_questions where mode='tactical' order by random() limit cnt) x;
  elsif p_cat='mixed' or p_cat is null then
    nt := greatest(1, cnt/4); nq := cnt-nt;
    select array_agg(id order by random()) into ids from (
      (select u as id from unnest(_pick_q(v_player,nq,coalesce(p_diff,0),null)) u)
      union all (select id from quiz_questions where mode='tactical' order by random() limit nt)) x;
  elsif 'tactical' = any(cats) then
    qc := array_to_string(array_remove(cats,'tactical'),',');
    nt := greatest(1, round(cnt::numeric/array_length(cats,1))::int); nq := cnt-nt;
    if qc='' then nt := cnt; nq := 0; end if;
    select array_agg(id order by random()) into ids from (
      (select u as id from unnest(case when nq>0 then _pick_q(v_player,nq,coalesce(p_diff,0),qc) else array[]::text[] end) u)
      union all (select id from quiz_questions where mode='tactical' order by random() limit nt)) x;
  else
    ids := _pick_q(v_player,cnt,coalesce(p_diff,0),p_cat);
  end if;
  if ids is null or array_length(ids,1) < 3 then
    select array_agg(id) into ids from (select id from quiz_questions where mode='quiz' and (p_cat='mixed' or payload->>'cat'=any(string_to_array(p_cat,','))) order by random() limit cnt) x;
  end if;
  if ids is null or array_length(ids,1) < 3 then raise exception 'no_questions'; end if;
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into party_rooms(code,host,status,state) values (c,v_player,'waiting',
        jsonb_build_object('qids',to_jsonb(ids),'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,'score','{}'::jsonb,'correct','{}'::jsonb,
          'max',mx,'cat',coalesce(p_cat,'mixed'),'diff',coalesce(p_diff,0),
          'players',jsonb_build_array(jsonb_build_object('id',v_player,'name',nm))));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $function$;
revoke all on function public.party_create_v2(text, text, integer, integer, integer) from public;
grant execute on function public.party_create_v2(text, text, integer, integer, integer) to anon, authenticated;

create or replace function public.party_join_v2(p_token text, p_code text)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m party_rooms; nm text;
begin
  select username into nm from players where id=v_player; if nm is null then return 'no_player'; end if;
  select * into m from party_rooms where code=upper(trim(p_code)) for update;
  if not found then return 'not_found'; end if;
  if exists (select 1 from jsonb_array_elements(m.state->'players') p where p->>'id'=v_player::text) then return 'ok'; end if;
  if m.status<>'waiting' then return 'started'; end if;
  if jsonb_array_length(m.state->'players') >= (m.state->>'max')::int then return 'full'; end if;
  update party_rooms set state=jsonb_set(state,'{players}',(state->'players') || jsonb_build_array(jsonb_build_object('id',v_player,'name',nm))), updated_at=now() where code=m.code;
  return 'ok';
end $function$;
revoke all on function public.party_join_v2(text, text) from public;
grant execute on function public.party_join_v2(text, text) to anon, authenticated;

create or replace function public.party_start_v2(p_token text, p_code text)
returns text
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m party_rooms;
begin
  select * into m from party_rooms where code=upper(trim(p_code)) for update;
  if not found then return 'not_found'; end if;
  if m.host<>v_player then return 'not_host'; end if;
  if m.status<>'waiting' then return 'ok'; end if;
  if jsonb_array_length(m.state->'players') < 2 then return 'need_players'; end if;
  update party_rooms set status='playing', updated_at=now(), state=state || jsonb_build_object('q_start',_duel_now()+4) where code=m.code;
  return 'ok';
end $function$;
revoke all on function public.party_start_v2(text, text) from public;
grant execute on function public.party_start_v2(text, text) to anon, authenticated;

create or replace function public.party_state_v2(p_token text, p_code text)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); m party_rooms; s jsonb; cur int; out jsonb; ra double precision; pid text := v_player::text; qid text; board jsonb;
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
end $function$;
revoke all on function public.party_state_v2(text, text) from public;
grant execute on function public.party_state_v2(text, text) to anon, authenticated;

create or replace function public.seen_sync_v2(p_token text, p_seen jsonb)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); merged jsonb;
begin
  if jsonb_typeof(p_seen) is distinct from 'array' then p_seen := '[]'::jsonb; end if;
  select coalesce(jsonb_agg(v order by v),'[]'::jsonb) into merged from (
    select distinct v::int v from (select jsonb_array_elements_text(seen_q) v from players where id=v_player
      union all select jsonb_array_elements_text(p_seen)) x where v ~ '^[0-9]{1,4}$') y;
  update players set seen_q=merged where id=v_player;
  return merged;
end $function$;
revoke all on function public.seen_sync_v2(text, jsonb) from public;
grant execute on function public.seen_sync_v2(text, jsonb) to anon, authenticated;

create or replace function public.submit_daily_v2(p_token text, p_answers jsonb)
returns jsonb
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); q text[]; qi text; c int := 0; t int := 0; x int;
begin
  if not exists (select 1 from players where id=v_player) then return jsonb_build_object('err','no_player'); end if;
  if exists (select 1 from daily_results where player_id=v_player and day=_today()) then return jsonb_build_object('err','done') || daily_status(v_player); end if;
  select array_agg(v) into q from jsonb_array_elements_text(get_daily()->'qids') v;
  foreach qi in array q loop
    t := t+1;
    if (p_answers->>qi) is not null and (p_answers->>qi) = (select payload->>'answer' from quiz_questions qq where qq.id=qi) then c := c+1; end if;
  end loop;
  x := c*10 + case when c=t then 25 else 0 end + 20;
  insert into daily_results(player_id,day,correct,total,score,xp) values (v_player,_today(),c,t,c*100,x);
  update players set xp=xp+x, level=1+(xp+x)/100, correct_answers=correct_answers+c, total_answers=total_answers+t, last_seen=now() where id=v_player;
  perform _log(v_player, t, c, 0,0,1, x);
  return jsonb_build_object('ok',true,'correct',c,'total',t,'xp',x,'score',c*100);
end $function$;
revoke all on function public.submit_daily_v2(text, jsonb) from public;
grant execute on function public.submit_daily_v2(text, jsonb) to anon, authenticated;

create or replace function public.submit_quiz_v2(p_token text, p_mode text, p_answers jsonb)
returns integer
language plpgsql
security definer
set search_path=public,extensions
AS $function$
declare
 v_player uuid := _auth(p_token); q record; a text; correct int := 0; total int := 0; gained int := 0;
  r numeric; rate int; ra int; dr numeric := 0; p numeric; k numeric; ok bool; isnew bool;
begin
  select rating, rated_answers into rate, ra from players where id=v_player;
  if rate is null then return 0; end if;
  r := rate;
  for q in select id, mode, payload from quiz_questions where mode = p_mode loop
    a := p_answers ->> q.id;
    if a is not null then
      total := total + 1; ok := (a = (q.payload ->> 'answer'));
      if ok then correct := correct + 1; end if;
      insert into player_seen(player_id,qid) values (v_player,q.id) on conflict do nothing;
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
  gained := least(gained, greatest(0, 1500 - coalesce((select xp from activity where player_id=v_player and day=_today()),0)));
  update players set
    xp = xp + gained, level = 1 + (xp + gained) / 100,
    quizzes_played = quizzes_played + 1, correct_answers = correct_answers + correct, total_answers = total_answers + total,
    rating = greatest(100, round(r)::int), rating_peak = greatest(rating_peak, round(r)::int), rated_answers = ra,
    last_seen = now()
  where id = v_player;
  insert into scores (player_id, mode, score, detail) values (v_player, p_mode, gained, jsonb_build_object('correct', correct, 'total', total));
  return gained;
end $function$;
revoke all on function public.submit_quiz_v2(text, text, jsonb) from public;
grant execute on function public.submit_quiz_v2(text, text, jsonb) to anon, authenticated;

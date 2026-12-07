-- ZONE 14 online duels: server-driven 1v1 rooms. All access via security definer RPCs.
create unique index if not exists matches_code_key on matches(code);
create index if not exists matches_created on matches(created_at);

create or replace function _duel_now() returns double precision language sql as $$ select extract(epoch from clock_timestamp())::double precision $$;

-- advance the timeline of a locked match row; applies results when finished
create or replace function _duel_advance(m matches) returns matches language plpgsql security definer set search_path=public as $$
declare s jsonb := m.state; n double precision := _duel_now(); cur int; qs double precision; ra double precision; i int;
  sh int; sg int; ch int; cg int; res text; xh int; xg int; gh bool; gg bool;
  bd double precision; bok bool; bright text; bans text; bpts int;
begin
  if m.status <> 'playing' then return m; end if;
  for i in 1..20 loop
    cur := (s->>'cur')::int; qs := (s->>'q_start')::double precision;
    ra := nullif(s->>'reveal_at','')::double precision;
    if (s->>'bot')='true' and ra is null and n >= qs and (s->'ans'->cur::text->'g') is null then
      bd := 2 + (abs(hashtext(m.code||cur::text))%70)/10.0;
      if n >= qs + bd then
        bok := (abs(hashtext(m.code||cur::text||'k'))%100) < 62;
        select payload->>'answer' into bright from quiz_questions where id=s->'qids'->>cur;
        bans := case when bok then bright else (select x from unnest(array['0','1','2','3']) x where x<>bright order by x offset (abs(hashtext(m.code||cur::text||'w'))%3) limit 1) end;
        bpts := case when bok then 100+round(50*(1-(bd*1000)/15000.0))::int else 0 end;
        s := jsonb_set(s,'{ans}', coalesce(s->'ans','{}'::jsonb) || jsonb_build_object(cur::text, coalesce(s->'ans'->cur::text,'{}'::jsonb) || jsonb_build_object('g', jsonb_build_object('a',bans,'ms',round(bd*1000)::int,'pts',bpts,'ok',bok))));
        s := s || jsonb_build_object('sg',(s->>'sg')::int+bpts,'cg',(s->>'cg')::int+(case when bok then 1 else 0 end));
      end if;
    end if;
    if ra is null then
      gh := (s->'ans'->cur::text->'h') is not null; gg := (s->'ans'->cur::text->'g') is not null;
      if gh and gg then ra := least(n, qs+16);
      elsif n >= qs+16 then ra := qs+16;
      end if;
      if ra is not null then s := jsonb_set(s,'{reveal_at}',to_jsonb(ra)); end if;
    end if;
    exit when ra is null;
    exit when n < ra + 3.5;
    cur := cur + 1;
    if cur >= jsonb_array_length(s->'qids') then
      s := jsonb_set(s,'{cur}',to_jsonb(cur)); s := jsonb_set(s,'{reveal_at}','null'::jsonb);
      m.status := 'done';
      sh := (s->>'sh')::int; sg := (s->>'sg')::int; ch := (s->>'ch')::int; cg := (s->>'cg')::int;
      xh := ch*5 + case when sh>sg then 30 when sh=sg then 15 else 10 end;
      xg := cg*5 + case when sg>sh then 30 when sh=sg then 15 else 10 end;
      if (s->>'bot')='true' then
        xh := ch*3; xg := 0;
        s := s || jsonb_build_object('xh',xh,'xg',0,'dh',0,'dg',0);
        update players set xp=xp+xh, level=1+(xp+xh)/100, correct_answers=correct_answers+ch,
          total_answers=total_answers+jsonb_array_length(s->'qids'), last_seen=now() where id=m.host;
        perform _log(m.host, jsonb_array_length(s->'qids'), ch, 0, 0, 0, xh);
        exit;
      end if;
      s := s || jsonb_build_object('xh',xh,'xg',xg);
      update players set xp=xp+xh, level=1+(xp+xh)/100, correct_answers=correct_answers+ch,
        total_answers=total_answers+jsonb_array_length(s->'qids'),
        wins=wins+(case when sh>sg then 1 else 0 end), losses=losses+(case when sh<sg then 1 else 0 end),
        draws=draws+(case when sh=sg then 1 else 0 end), last_seen=now() where id=m.host;
      update players set xp=xp+xg, level=1+(xp+xg)/100, correct_answers=correct_answers+cg,
        total_answers=total_answers+jsonb_array_length(s->'qids'),
        wins=wins+(case when sg>sh then 1 else 0 end), losses=losses+(case when sg<sh then 1 else 0 end),
        draws=draws+(case when sh=sg then 1 else 0 end), last_seen=now() where id=m.guest;
      declare rh int; rg int; eh numeric; kh int; kg int; dh int; dg int; scr numeric; gh2 int; gg2 int; begin
        select rating, wins+losses+draws into rh, gh2 from players where id=m.host;
        select rating, wins+losses+draws into rg, gg2 from players where id=m.guest;
        eh := 1/(1+power(10,(rg-rh)/400.0));
        scr := case when sh>sg then 1 when sh=sg then 0.5 else 0 end;
        kh := case when gh2<20 then 32 else 20 end; kg := case when gg2<20 then 32 else 20 end;
        dh := round(kh*(scr-eh))::int; dg := round(kg*((1-scr)-(1-eh)))::int;
        update players set rating=greatest(100,rating+dh), rating_peak=greatest(rating_peak,rating+dh) where id=m.host;
        update players set rating=greatest(100,rating+dg), rating_peak=greatest(rating_peak,rating+dg) where id=m.guest;
        s := s || jsonb_build_object('dh',dh,'dg',dg);
        perform _log(m.host, jsonb_array_length(s->'qids'), ch, 1, case when sh>sg then 1 else 0 end, 0, xh);
        perform _log(m.guest, jsonb_array_length(s->'qids'), cg, 1, case when sg>sh then 1 else 0 end, 0, xg);
      end;
      exit;
    end if;
    s := jsonb_set(s,'{cur}',to_jsonb(cur));
    s := jsonb_set(s,'{q_start}',to_jsonb(ra+3.5));
    s := jsonb_set(s,'{reveal_at}','null'::jsonb);
  end loop;
  m.state := s; m.updated_at := now();
  update matches set state=m.state, status=m.status, updated_at=m.updated_at where id=m.id;
  return m;
end $$;

create or replace function create_duel(p_player uuid) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  delete from matches where status='waiting' and created_at < now()-interval '30 minutes';
  delete from matches where created_at < now()-interval '3 days';
  select array_agg(id) into qa from (select id from quiz_questions where mode='quiz' order by random() limit 5) x;
  select array_agg(id) into ta from (select id from quiz_questions where mode='tactical' order by random() limit 2) x;
  ids := to_jsonb(array[qa[1],qa[2],ta[1],qa[3],qa[4],ta[2],qa[5]]);
  loop
    c := ''; for i in 1..5 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into matches(code,host,status,state) values (c,p_player,'waiting',
        jsonb_build_object('qids',ids,'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,
          'sh',0,'sg',0,'ch',0,'cg',0,'nh',nm,'ng',null));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;

create or replace function join_duel(p_player uuid, p_code text) returns text language plpgsql security definer set search_path=public as $$
declare m matches; nm text;
begin
  select username into nm from players where id=p_player; if nm is null then return 'no_player'; end if;
  select * into m from matches where code=upper(trim(p_code)) for update;
  if not found then return 'not_found'; end if;
  if m.host=p_player then return 'own'; end if;
  if m.status<>'waiting' then return 'taken'; end if;
  update matches set guest=p_player, status='playing', updated_at=now(),
    state = state || jsonb_build_object('ng',nm,'q_start',_duel_now()+4) where id=m.id;
  return 'ok';
end $$;

create or replace function duel_answer(p_player uuid, p_code text, p_idx int, p_ans text) returns jsonb language plpgsql security definer set search_path=public as $$
declare m matches; s jsonb; side text; cur int; qs double precision; n double precision := _duel_now();
  qid text; right_ans text; ok bool; ms int; pts int;
begin
  select * into m from matches where code=upper(trim(p_code)) for update;
  if not found or m.status<>'playing' then return jsonb_build_object('err','not_playing'); end if;
  side := case when m.host=p_player then 'h' when m.guest=p_player then 'g' else null end;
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
end $$;

create or replace function duel_state(p_player uuid, p_code text) returns jsonb language plpgsql security definer set search_path=public as $$
declare m matches; s jsonb; side text; cur int; out jsonb; ra double precision; rev jsonb := null; qid text;
begin
  select * into m from matches where code=upper(trim(p_code)) for update;
  if not found then return jsonb_build_object('err','not_found'); end if;
  side := case when m.host=p_player then 'h' when m.guest=p_player then 'g' else null end;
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
end $$;

revoke all on function create_duel(uuid), join_duel(uuid,text), duel_answer(uuid,text,int,text), duel_state(uuid,text) from public;
grant execute on function create_duel(uuid), join_duel(uuid,text), duel_answer(uuid,text,int,text), duel_state(uuid,text) to anon, authenticated;
revoke all on function _duel_advance(matches), _duel_now() from public, anon, authenticated;
-- lock direct table access: duels go through RPCs only
drop policy if exists "matches update" on matches;
drop policy if exists "matches insert" on matches;
drop policy if exists "matches read" on matches;

insert into players(username,pin_hash) select 'zone14_bot', extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf')) where not exists (select 1 from players where username='zone14_bot');

create or replace function create_bot_duel(p_player uuid) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text; bot uuid;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  select id into bot from players where username='zone14_bot';
  select array_agg(id) into qa from (select id from quiz_questions where mode='quiz' order by random() limit 5) x;
  select array_agg(id) into ta from (select id from quiz_questions where mode='tactical' order by random() limit 2) x;
  ids := to_jsonb(array[qa[1],qa[2],ta[1],qa[3],qa[4],ta[2],qa[5]]);
  loop
    c := ''; for i in 1..5 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into matches(code,host,guest,status,state) values (c,p_player,bot,'playing',
        jsonb_build_object('qids',ids,'cur',0,'q_start',_duel_now()+4,'reveal_at',null,'ans','{}'::jsonb,
          'sh',0,'sg',0,'ch',0,'cg',0,'nh',nm,'ng','ZONE Bot','bot','true'));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;
revoke all on function create_bot_duel(uuid) from public;
grant execute on function create_bot_duel(uuid) to anon, authenticated;

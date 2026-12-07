-- v48: server-side no-repeat picks (host/player seen_q shared with client sync)
create or replace function _pick_q(p_player uuid, p_limit int, p_diff int, p_cat text) returns text[] language plpgsql security definer set search_path=public as $$
declare sq jsonb; fresh int; res text[]; bank text[];
begin
  select coalesce(seen_q,'[]'::jsonb) into sq from players where id=p_player;
  select array_agg(id) into bank from quiz_questions where mode='quiz'
    and (coalesce(p_diff,0)=0 or (payload->>'diff')::int=p_diff) and (p_cat is null or p_cat='mixed' or payload->>'cat'=p_cat);
  if bank is null then return null; end if;
  select count(*) into fresh from unnest(bank) b where not (sq @> to_jsonb(substr(b,2)::int));
  if fresh < p_limit then
    select coalesce(jsonb_agg(v),'[]'::jsonb) into sq from jsonb_array_elements(sq) v where not (bank @> array['q'||v::text]);
  end if;
  select array_agg(id) into res from (select b as id from unnest(bank) b order by (sq @> to_jsonb(substr(b,2)::int)), random() limit p_limit) x;
  update players set seen_q=(select coalesce(jsonb_agg(distinct v),'[]'::jsonb) from (select jsonb_array_elements(sq) v union select to_jsonb(substr(r,2)::int) from unnest(res) r) u) where id=p_player;
  return res;
end $$;
revoke all on function _pick_q(uuid,int,int,text) from public, anon, authenticated;

create or replace function create_duel(p_player uuid) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  delete from matches where status='waiting' and created_at < now()-interval '30 minutes';
  delete from matches where created_at < now()-interval '3 days';
  qa := _pick_q(p_player,5,0,null);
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

create or replace function create_bot_duel(p_player uuid) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text; bot uuid;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  select id into bot from players where username='zone14_bot';
  qa := _pick_q(p_player,5,0,null);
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
      (select u as id from unnest(_pick_q(p_player,nq,coalesce(p_diff,0),null)) u)
      union all (select id from quiz_questions where mode='tactical' order by random() limit nt)) x;
  else
    ids := _pick_q(p_player,cnt,coalesce(p_diff,0),p_cat);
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


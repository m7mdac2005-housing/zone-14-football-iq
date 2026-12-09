-- Friends League: private leagues with a join code; ranking by weekly or monthly XP
create table if not exists leagues(code text primary key, name text not null, owner uuid not null references players(id) on delete cascade, created_at timestamptz not null default now());
create table if not exists league_members(code text not null references leagues(code) on delete cascade, player_id uuid not null references players(id) on delete cascade, joined_at timestamptz not null default now(), primary key(code, player_id));
alter table leagues enable row level security;
alter table league_members enable row level security;
revoke all on leagues, league_members from anon, authenticated;

create or replace function league_create(p_player uuid, p_name text) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text := trim(coalesce(p_name,''));
begin
  if not exists(select 1 from players where id=p_player) then raise exception 'no_player'; end if;
  if char_length(nm) < 2 or char_length(nm) > 24 then raise exception 'bad_name'; end if;
  if (select count(*) from league_members where player_id=p_player) >= 5 then raise exception 'too_many'; end if;
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into leagues(code,name,owner) values (c,nm,p_player);
      insert into league_members(code,player_id) values (c,p_player);
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;

create or replace function league_join(p_player uuid, p_code text) returns jsonb language plpgsql security definer set search_path=public as $$
declare l leagues; c text := upper(trim(coalesce(p_code,'')));
begin
  if not exists(select 1 from players where id=p_player) then raise exception 'no_player'; end if;
  select * into l from leagues where code=c; if l.code is null then raise exception 'no_league'; end if;
  if exists(select 1 from league_members where code=c and player_id=p_player) then return jsonb_build_object('code',l.code,'name',l.name); end if;
  if (select count(*) from league_members where player_id=p_player) >= 5 then raise exception 'too_many'; end if;
  if (select count(*) from league_members where code=c) >= 30 then raise exception 'full'; end if;
  insert into league_members(code,player_id) values (c,p_player);
  return jsonb_build_object('code',l.code,'name',l.name);
end $$;

create or replace function league_my(p_player uuid) returns jsonb language sql security definer set search_path=public as $$
  select coalesce(jsonb_agg(jsonb_build_object('code',l.code,'name',l.name,'members',(select count(*) from league_members x where x.code=l.code)) order by m.joined_at),'[]'::jsonb)
  from league_members m join leagues l on l.code=m.code where m.player_id=p_player $$;

create or replace function league_board(p_player uuid, p_code text, p_period text) returns jsonb language plpgsql security definer set search_path=public as $$
declare c text := upper(trim(coalesce(p_code,''))); l leagues; since date; rows jsonb;
begin
  if not exists(select 1 from league_members where code=c and player_id=p_player) then raise exception 'not_member'; end if;
  select * into l from leagues where code=c;
  since := case when p_period='month' then date_trunc('month', _today())::date else _weekstart(_today()) end;
  select coalesce(jsonb_agg(jsonb_build_object('username',u,'xp',x,'rating',r) order by x desc, r desc, u),'[]'::jsonb) into rows from (
    select p.username u, coalesce((select sum(a.xp) from activity a where a.player_id=p.id and a.day >= since),0)::bigint x, p.rating r
    from league_members m join players p on p.id=m.player_id where m.code=c) t;
  return jsonb_build_object('code',l.code,'name',l.name,'period',case when p_period='month' then 'month' else 'week' end,'rows',rows);
end $$;

create or replace function league_leave(p_player uuid, p_code text) returns boolean language plpgsql security definer set search_path=public as $$
begin
  delete from league_members where player_id=p_player and code=upper(trim(coalesce(p_code,'')));
  delete from leagues where code=upper(trim(coalesce(p_code,''))) and not exists(select 1 from league_members where code=leagues.code);
  return true;
end $$;
revoke all on function league_create(uuid,text), league_join(uuid,text), league_my(uuid), league_board(uuid,text,text), league_leave(uuid,text) from public;
grant execute on function league_create(uuid,text), league_join(uuid,text), league_my(uuid), league_board(uuid,text,text), league_leave(uuid,text) to anon, authenticated;

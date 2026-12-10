-- ZONE 14 IQ - Replay Challenge, backend. Additive: nothing here touches an existing table or function.
-- A challenge is one finished round stored under a short code: the same questions, the score to beat,
-- and a link anyone can open. Questions are keyed by their English text, which is stable in the bank.

create table if not exists challenge_rooms(
  code text primary key,
  owner uuid not null references players(id) on delete cascade,
  owner_name text not null,
  qtxt jsonb not null,
  target integer not null default 0,
  mode text not null default 'quiz',
  created_at timestamptz not null default now()
);
create index if not exists challenge_owner_idx on challenge_rooms(owner);
alter table challenge_rooms enable row level security;
revoke all on challenge_rooms from anon, authenticated;

create table if not exists challenge_results(
  code text not null references challenge_rooms(code) on delete cascade,
  player_id uuid not null references players(id) on delete cascade,
  score integer not null default 0,
  at timestamptz not null default now(),
  primary key(code, player_id)
);
alter table challenge_results enable row level security;
revoke all on challenge_results from anon, authenticated;

create or replace function challenge_create(p_token text, p_qtxt jsonb, p_target integer, p_mode text)
returns text language plpgsql security definer set search_path=public,extensions as $$
declare v_player uuid := _auth(p_token); c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text;
begin
  if jsonb_typeof(p_qtxt) <> 'array' or jsonb_array_length(p_qtxt) < 1 or jsonb_array_length(p_qtxt) > 20 then raise exception 'bad_set'; end if;
  select username into nm from players where id = v_player;
  if nm is null then raise exception 'no_player'; end if;
  delete from challenge_rooms where owner = v_player and created_at < now() - interval '30 days';
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1 + floor(random() * length(chars))::int, 1); end loop;
    begin
      insert into challenge_rooms(code, owner, owner_name, qtxt, target, mode)
      values (c, v_player, nm, p_qtxt, greatest(coalesce(p_target,0),0), coalesce(nullif(trim(p_mode),''),'quiz'));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;

-- anyone with the link can read the set: this is the share surface, so it takes no token
create or replace function challenge_get(p_code text) returns jsonb language plpgsql security definer set search_path=public,extensions as $$
declare r challenge_rooms;
begin
  select * into r from challenge_rooms where code = upper(trim(coalesce(p_code,'')));
  if r.code is null then return null; end if;
  return jsonb_build_object('code', r.code, 'owner', r.owner_name, 'target', r.target, 'mode', r.mode,
    'qtxt', r.qtxt, 'plays', (select count(*) from challenge_results x where x.code = r.code),
    'best', coalesce((select max(score) from challenge_results x where x.code = r.code), 0));
end $$;

create or replace function challenge_submit(p_token text, p_code text, p_score integer)
returns jsonb language plpgsql security definer set search_path=public,extensions as $$
declare v_player uuid := _auth(p_token); r challenge_rooms; sc int := greatest(coalesce(p_score,0),0);
begin
  select * into r from challenge_rooms where code = upper(trim(coalesce(p_code,'')));
  if r.code is null then raise exception 'no_challenge'; end if;
  insert into challenge_results(code, player_id, score) values (r.code, v_player, sc)
  on conflict (code, player_id) do update set score = greatest(challenge_results.score, excluded.score), at = now();
  select score into sc from challenge_results where code = r.code and player_id = v_player;
  return jsonb_build_object('code', r.code, 'owner', r.owner_name, 'target', r.target, 'you', sc,
    'beat', sc > r.target, 'best', coalesce((select max(score) from challenge_results x where x.code = r.code), 0));
end $$;

revoke all on function challenge_create(text,jsonb,integer,text), challenge_get(text), challenge_submit(text,text,integer) from public;
grant execute on function challenge_create(text,jsonb,integer,text) to anon, authenticated;
grant execute on function challenge_get(text) to anon, authenticated;
grant execute on function challenge_submit(text,text,integer) to anon, authenticated;

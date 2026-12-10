-- ZONE 14 IQ - auth step 1 of 3: sessions + token helper + PIN hardening.
-- Additive only: nothing here removes or changes an existing function, so the live client keeps working.
-- Rollout: (1) this file, (2) client switches to login_v2 + *_v2 functions, (3) sql/029 drops the id-trusting originals.

create extension if not exists pgcrypto;

-- one row per live session; only the hash of the token is stored
create table if not exists sessions(
  token_hash text primary key,
  player_id uuid not null references players(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_used timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '180 days'
);
create index if not exists sessions_player_idx on sessions(player_id);
alter table sessions enable row level security;
revoke all on sessions from anon, authenticated;

-- per-device login limiting, next to the existing per-username table
create table if not exists login_fail_dev(
  uname text not null,
  device text not null,
  fails int not null default 0,
  locked_until timestamptz,
  last_fail timestamptz not null default now(),
  primary key(uname, device)
);
alter table login_fail_dev enable row level security;
revoke all on login_fail_dev from anon, authenticated;

-- weak PIN rules: 4-8 digits, no 1234/0000, no sequential run, no repeated digit
create or replace function _pin_ok(p_pin text) returns boolean language plpgsql immutable set search_path=public as $$
declare s text := coalesce(p_pin,''); i int; seq boolean := true;
begin
  if s !~ '^[0-9]{4,8}$' then return false; end if;
  if s in ('1234','123456','1234567','12345678','4321','0000','00000','000000','1111','2222','3333','4444','5555','6666','7777','8888','9999','1212','2121','1122') then return false; end if;
  if length(replace(s, substr(s,1,1), '')) = 0 then return false; end if;
  for i in 3..length(s) loop
    if (substr(s,i,1)::int - substr(s,i-1,1)::int) <> (substr(s,2,1)::int - substr(s,1,1)::int) then seq := false; end if;
  end loop;
  if seq and abs(substr(s,2,1)::int - substr(s,1,1)::int) between 1 and 3 then return false; end if;
  return true;
end $$;

-- resolve a session token to a player id; the only place identity is decided
create or replace function _auth(p_token text) returns uuid language plpgsql security definer set search_path=public,extensions as $$
declare h text; pid uuid;
begin
  if p_token is null or length(p_token) < 20 then raise exception 'auth'; end if;
  h := encode(digest(p_token,'sha256'),'hex');
  select s.player_id into pid from sessions s where s.token_hash = h and s.expires_at > now();
  if pid is null then raise exception 'auth'; end if;
  update sessions set last_used = now() where token_hash = h;
  return pid;
end $$;

create or replace function _new_token(p_player uuid) returns text language plpgsql security definer set search_path=public,extensions as $$
declare t text := encode(gen_random_bytes(32),'hex');
begin
  insert into sessions(token_hash, player_id) values (encode(digest(t,'sha256'),'hex'), p_player);
  delete from sessions where player_id = p_player and (expires_at < now() or last_used < now() - interval '400 days');
  return t;
end $$;

revoke all on function _pin_ok(text), _auth(text), _new_token(uuid) from public;

-- login: same PIN check and same 15-minute lock, now also per device, and it hands back a token
create or replace function login_v2(p_username text, p_pin text, p_device text)
returns jsonb language plpgsql security definer set search_path=public,extensions as $$
declare u text := lower(trim(coalesce(p_username,''))); d text := coalesce(nullif(trim(p_device),''),'?'); f login_fail; fd login_fail_dev; ok boolean; p players; tok text;
begin
  select * into f from login_fail where uname = u;
  if f.locked_until is not null and f.locked_until > now() then raise exception 'too_many_attempts'; end if;
  select * into fd from login_fail_dev where uname = u and device = d;
  if fd.locked_until is not null and fd.locked_until > now() then raise exception 'too_many_attempts'; end if;

  select * into p from players where username = trim(p_username);
  ok := p.id is not null and p.pin_hash = crypt(p_pin, p.pin_hash);

  if not ok then
    if p.id is not null then
      insert into login_fail(uname,fails,last_fail) values (u,1,now())
      on conflict (uname) do update set fails = case when login_fail.last_fail < now() - interval '30 minutes' then 1 else login_fail.fails+1 end,
        last_fail = now(),
        locked_until = case when (case when login_fail.last_fail < now() - interval '30 minutes' then 1 else login_fail.fails+1 end) >= 20 then now() + interval '15 minutes' else null end;
      insert into login_fail_dev(uname,device,fails,last_fail) values (u,d,1,now())
      on conflict (uname,device) do update set fails = case when login_fail_dev.last_fail < now() - interval '30 minutes' then 1 else login_fail_dev.fails+1 end,
        last_fail = now(),
        locked_until = case when (case when login_fail_dev.last_fail < now() - interval '30 minutes' then 1 else login_fail_dev.fails+1 end) >= 5 then now() + interval '15 minutes' else null end;
    end if;
    return null;
  end if;

  delete from login_fail where uname = u;
  delete from login_fail_dev where uname = u and device = d;
  update players set last_seen = now() where id = p.id;
  tok := _new_token(p.id);
  return jsonb_build_object('token', tok, 'row', jsonb_build_object(
    'id', p.id, 'username', p.username, 'xp', p.xp, 'level', p.level, 'wins', p.wins, 'losses', p.losses,
    'draws', p.draws, 'best_streak', p.best_streak, 'quizzes_played', p.quizzes_played,
    'tactical_played', p.tactical_played, 'correct_answers', p.correct_answers,
    'total_answers', p.total_answers, 'rating', p.rating));
end $$;

-- signup: refuses weak PINs, then logs in through the same path so the client always gets a token
create or replace function signup_v2(p_username text, p_pin text, p_device text)
returns jsonb language plpgsql security definer set search_path=public,extensions as $$
declare u text := trim(coalesce(p_username,''));
begin
  if char_length(u) < 2 or char_length(u) > 16 then raise exception 'bad_username'; end if;
  if not _pin_ok(p_pin) then raise exception 'weak_pin'; end if;
  if exists(select 1 from players where lower(username) = lower(u)) then raise exception 'username_taken'; end if;
  insert into players(username, pin_hash) values (u, crypt(p_pin, gen_salt('bf')));
  return login_v2(u, p_pin, p_device);
end $$;

revoke all on function login_v2(text,text,text), signup_v2(text,text,text) from public;
grant execute on function login_v2(text,text,text), signup_v2(text,text,text) to anon, authenticated;

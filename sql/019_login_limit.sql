-- anti-cheat: lock a name for 15 minutes after 5 wrong PIN attempts
create table if not exists login_fail (uname text primary key, fails int not null default 0, locked_until timestamptz, last_fail timestamptz not null default now());
alter table login_fail enable row level security;
create or replace function public.login(p_username text, p_pin text)
 returns table(id uuid, username text, xp integer, level integer, wins integer, losses integer, draws integer, best_streak integer, quizzes_played integer, tactical_played integer, correct_answers integer, total_answers integer, rating integer)
 language plpgsql security definer set search_path to 'public','extensions' as $function$
declare u text := lower(trim(p_username)); f login_fail; ok boolean;
begin
  select * into f from login_fail where uname=u;
  if f.locked_until is not null and f.locked_until > now() then raise exception 'too_many_attempts'; end if;
  select exists(select 1 from players p where p.username = trim(p_username) and p.pin_hash = crypt(p_pin, p.pin_hash)) into ok;
  if not ok then
    if exists(select 1 from players p where p.username = trim(p_username)) then
      insert into login_fail(uname,fails,last_fail) values (u,1,now())
      on conflict (uname) do update set fails = case when login_fail.last_fail < now() - interval '30 minutes' then 1 else login_fail.fails+1 end,
        last_fail=now(),
        locked_until = case when (case when login_fail.last_fail < now() - interval '30 minutes' then 1 else login_fail.fails+1 end) >= 5 then now() + interval '15 minutes' else null end;
    end if;
    return;
  end if;
  delete from login_fail where uname=u;
  return query select p.id, p.username, p.xp, p.level, p.wins, p.losses, p.draws, p.best_streak, p.quizzes_played, p.tactical_played, p.correct_answers, p.total_answers, p.rating
  from players p where p.username = trim(p_username);
  update players set last_seen = now() where players.username = trim(p_username);
end $function$;

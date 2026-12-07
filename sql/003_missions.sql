-- Daily challenge (same questions for everyone, one scored attempt/day), weekly missions, monthly season.
create table if not exists activity (player_id uuid not null references players(id) on delete cascade, day date not null,
  answers int not null default 0, correct int not null default 0, duels int not null default 0, duel_wins int not null default 0, daily int not null default 0, xp int not null default 0,
  primary key(player_id, day));
alter table activity enable row level security;
create table if not exists mission_claims (player_id uuid not null references players(id) on delete cascade, week date not null, mission text not null, primary key(player_id,week,mission));
alter table mission_claims enable row level security;
create table if not exists daily_questions (day date primary key, qids text[] not null);
alter table daily_questions enable row level security;
create table if not exists daily_results (player_id uuid not null references players(id) on delete cascade, day date not null, correct int not null, total int not null, score int not null, xp int not null, primary key(player_id,day));
alter table daily_results enable row level security;

create or replace function _today() returns date language sql stable as $$ select (now() at time zone 'Africa/Cairo')::date $$;
create or replace function _weekstart(d date) returns date language sql immutable as $$ select (d - ((extract(isodow from d)::int + 1) % 7))::date $$; -- Saturday start

create or replace function _log(p_player uuid, p_answers int, p_correct int, p_duels int, p_wins int, p_daily int, p_xp int) returns void language sql security definer set search_path=public as $$
 insert into activity(player_id,day,answers,correct,duels,duel_wins,daily,xp) values (p_player,_today(),p_answers,p_correct,p_duels,p_wins,p_daily,p_xp)
 on conflict (player_id,day) do update set answers=activity.answers+excluded.answers, correct=activity.correct+excluded.correct, duels=activity.duels+excluded.duels,
   duel_wins=activity.duel_wins+excluded.duel_wins, daily=activity.daily+excluded.daily, xp=activity.xp+excluded.xp $$;

-- hook into quiz scoring
create or replace function _submit_quiz_log() returns trigger language plpgsql security definer set search_path=public as $$
begin
  perform _log(new.player_id, coalesce((new.detail->>'total')::int,0), coalesce((new.detail->>'correct')::int,0), 0,0,0, new.score);
  return new;
end $$;
drop trigger if exists scores_log on scores;
create trigger scores_log after insert on scores for each row execute function _submit_quiz_log();

create or replace function get_daily() returns jsonb language plpgsql security definer set search_path=public as $$
declare q text[]; d date := _today();
begin
  select qids into q from daily_questions where day=d;
  if q is null then
    select array_agg(id) into q from (select id from quiz_questions where mode='quiz' order by random() limit 10) x;
    insert into daily_questions(day,qids) values (d,q) on conflict do nothing;
    select qids into q from daily_questions where day=d;
  end if;
  return jsonb_build_object('day',d,'qids',to_jsonb(q));
end $$;

create or replace function daily_status(p_player uuid) returns jsonb language sql security definer set search_path=public as $$
 select coalesce((select jsonb_build_object('done',true,'correct',correct,'total',total,'score',score,'xp',xp) from daily_results where player_id=p_player and day=_today()), jsonb_build_object('done',false)) $$;

create or replace function submit_daily(p_player uuid, p_answers jsonb) returns jsonb language plpgsql security definer set search_path=public as $$
declare q text[]; qi text; c int := 0; t int := 0; x int;
begin
  if not exists (select 1 from players where id=p_player) then return jsonb_build_object('err','no_player'); end if;
  if exists (select 1 from daily_results where player_id=p_player and day=_today()) then return jsonb_build_object('err','done') || daily_status(p_player); end if;
  select array_agg(v) into q from jsonb_array_elements_text(get_daily()->'qids') v;
  foreach qi in array q loop
    t := t+1;
    if (p_answers->>qi) is not null and (p_answers->>qi) = (select payload->>'answer' from quiz_questions qq where qq.id=qi) then c := c+1; end if;
  end loop;
  x := c*10 + case when c=t then 25 else 0 end + 20;
  insert into daily_results(player_id,day,correct,total,score,xp) values (p_player,_today(),c,t,c*100,x);
  update players set xp=xp+x, level=1+(xp+x)/100, correct_answers=correct_answers+c, total_answers=total_answers+t, last_seen=now() where id=p_player;
  perform _log(p_player, t, c, 0,0,1, x);
  return jsonb_build_object('ok',true,'correct',c,'total',t,'xp',x,'score',c*100);
end $$;

create or replace function daily_board() returns table(username text, correct int, score int) language sql security definer set search_path=public as $$
 select p.username, r.correct, r.score from daily_results r join players p on p.id=r.player_id where r.day=_today() order by r.score desc, r.xp desc, p.username limit 20 $$;

create or replace function season_board() returns table(username text, xp bigint, rating int) language sql security definer set search_path=public as $$
 select p.username, sum(a.xp)::bigint, p.rating from activity a join players p on p.id=a.player_id
 where a.day >= date_trunc('month', _today())::date group by p.id, p.username, p.rating order by 2 desc, 3 desc limit 50 $$;

create or replace function _missions() returns table(key text, kind text, target int, reward int) language sql immutable as $$
 values ('answer40','answers',40,60),('correct25','correct',25,80),('duels3','duels',3,70),('win1','duel_wins',1,50),('daily3','daily',3,90) $$;

create or replace function get_missions(p_player uuid) returns jsonb language plpgsql security definer set search_path=public as $$
declare w date := _weekstart(_today()); a record; out jsonb := '[]'::jsonb; m record; v int;
begin
  select coalesce(sum(answers),0) answers, coalesce(sum(correct),0) correct, coalesce(sum(duels),0) duels, coalesce(sum(duel_wins),0) duel_wins, coalesce(sum(daily),0) daily
    into a from activity where player_id=p_player and day>=w and day<w+7;
  for m in select * from _missions() loop
    v := case m.kind when 'answers' then a.answers when 'correct' then a.correct when 'duels' then a.duels when 'duel_wins' then a.duel_wins else a.daily end;
    out := out || jsonb_build_object('key',m.key,'target',m.target,'reward',m.reward,'progress',least(v,m.target),
       'claimed', exists(select 1 from mission_claims where player_id=p_player and week=w and mission=m.key));
  end loop;
  return jsonb_build_object('week',w,'ends',w+7,'missions',out);
end $$;

create or replace function claim_mission(p_player uuid, p_key text) returns jsonb language plpgsql security definer set search_path=public as $$
declare w date := _weekstart(_today()); g jsonb; it jsonb;
begin
  g := get_missions(p_player);
  select e into it from jsonb_array_elements(g->'missions') e where e->>'key'=p_key;
  if it is null then return jsonb_build_object('err','unknown'); end if;
  if (it->>'progress')::int < (it->>'target')::int then return jsonb_build_object('err','not_done'); end if;
  begin insert into mission_claims(player_id,week,mission) values (p_player,w,p_key);
  exception when unique_violation then return jsonb_build_object('err','claimed'); end;
  update players set xp=xp+(it->>'reward')::int, level=1+(xp+(it->>'reward')::int)/100 where id=p_player;
  perform _log(p_player,0,0,0,0,0,(it->>'reward')::int);
  return jsonb_build_object('ok',true,'reward',(it->>'reward')::int);
end $$;

revoke all on function get_daily(), daily_status(uuid), submit_daily(uuid,jsonb), daily_board(), season_board(), get_missions(uuid), claim_mission(uuid,text) from public;
grant execute on function get_daily(), daily_status(uuid), submit_daily(uuid,jsonb), daily_board(), season_board(), get_missions(uuid), claim_mission(uuid,text) to anon, authenticated;
revoke all on function _log(uuid,int,int,int,int,int,int), _missions(), _today(), _weekstart(date) from public, anon, authenticated;

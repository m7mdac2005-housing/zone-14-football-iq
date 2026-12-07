-- v46: persist seen quiz ids per account so questions do not repeat across sessions/devices
alter table players add column if not exists seen_q jsonb not null default '[]'::jsonb;
create or replace function seen_sync(p_player uuid, p_seen jsonb) returns jsonb language plpgsql security definer set search_path=public as $$
declare merged jsonb;
begin
  if jsonb_typeof(p_seen) is distinct from 'array' then p_seen := '[]'::jsonb; end if;
  select coalesce(jsonb_agg(v order by v),'[]'::jsonb) into merged from (
    select distinct v::int v from (select jsonb_array_elements_text(seen_q) v from players where id=p_player
      union all select jsonb_array_elements_text(p_seen)) x where v ~ '^[0-9]{1,4}$') y;
  update players set seen_q=merged where id=p_player;
  return merged;
end $$;

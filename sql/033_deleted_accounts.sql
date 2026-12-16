-- ZONE 14 IQ - v138: deletion tombstones, so a backup restore can never bring a deleted account back.
-- The live row is still removed immediately; the tombstone only records that the id must stay gone.

create table if not exists deleted_accounts(
  id uuid primary key,
  deleted_at timestamptz not null default now()
);
alter table deleted_accounts enable row level security;
revoke all on deleted_accounts from anon, authenticated;

create or replace function delete_account_v2(p_token text, p_pin text) returns jsonb
language plpgsql security definer set search_path=public,extensions as $$
declare pid uuid; p players; n_matches int;
begin
  pid := _auth(p_token);
  select * into p from players where id = pid;
  if p.id is null then raise exception 'auth'; end if;
  if p.pin_hash is null or p.pin_hash <> crypt(coalesce(p_pin,''), p.pin_hash) then
    raise exception 'bad_pin';
  end if;

  insert into deleted_accounts(id) values (pid) on conflict (id) do nothing;

  delete from matches where host = pid or guest = pid;
  get diagnostics n_matches = row_count;

  delete from players where id = pid;
  if exists (select 1 from players where id = pid) then
    raise exception 'delete_failed';
  end if;

  return jsonb_build_object('ok', true, 'matches_removed', n_matches);
end $$;

revoke all on function delete_account_v2(text,text) from public;
grant execute on function delete_account_v2(text,text) to anon, authenticated;

-- after any restore from a backup, run this to drop every account that was deleted since:
--   delete from players where id in (select id from deleted_accounts);

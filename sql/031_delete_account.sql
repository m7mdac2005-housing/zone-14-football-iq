-- ZONE 14 IQ - v134: account deletion (required before any store release).
-- Deletes only the caller's own account: identity comes from the session token, never from a client-supplied id.
-- Requires the PIN as a second proof, so a stolen token alone cannot wipe an account.
-- Cascades handle activity, scores, sessions, leagues, party rows, challenge rooms and daily rows;
-- only matches has NO ACTION on players, so those rows go first.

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

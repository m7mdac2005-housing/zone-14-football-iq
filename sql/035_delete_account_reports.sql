-- Account deletion must also remove the player's question reports:
-- they carry the player name plus free text, so they are account-linked data.
create or replace function public.delete_account_v2(p_token text, p_pin text)
returns jsonb
language plpgsql
security definer
set search_path to 'public','extensions'
as $function$
declare pid uuid; p players; n_matches int; n_reports int; v_user text;
begin
  pid := _auth(p_token);
  select * into p from players where id = pid;
  if p.id is null then raise exception 'auth'; end if;
  if p.pin_hash is null or p.pin_hash <> crypt(coalesce(p_pin,''), p.pin_hash) then
    raise exception 'bad_pin';
  end if;
  v_user := p.username;

  insert into deleted_accounts(id) values (pid) on conflict (id) do nothing;

  delete from question_reports where reporter = v_user;
  get diagnostics n_reports = row_count;

  delete from matches where host = pid or guest = pid;
  get diagnostics n_matches = row_count;

  delete from players where id = pid;
  if exists (select 1 from players where id = pid) then
    raise exception 'delete_failed';
  end if;

  return jsonb_build_object('ok', true, 'matches_removed', n_matches, 'reports_removed', n_reports);
end $function$;

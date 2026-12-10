-- ZONE 14 IQ - Replay Challenge: the create call takes the question set as text.
-- PostgREST refused to resolve the jsonb-argument version (PGRST202) even though the function and its
-- grants were correct, so the set travels as a JSON string and is cast inside the function.

drop function if exists public.challenge_create(text, jsonb, integer, text);

create or replace function challenge_create(p_token text, p_qtxt text, p_target integer, p_mode text)
returns text language plpgsql security definer set search_path=public,extensions as $$
declare v_player uuid := _auth(p_token); c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text; j jsonb;
begin
  begin j := p_qtxt::jsonb; exception when others then raise exception 'bad_set'; end;
  if j is null or jsonb_typeof(j) <> 'array' or jsonb_array_length(j) < 1 or jsonb_array_length(j) > 20 then raise exception 'bad_set'; end if;
  select username into nm from players where id = v_player;
  if nm is null then raise exception 'no_player'; end if;
  delete from challenge_rooms where owner = v_player and created_at < now() - interval '30 days';
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1 + floor(random() * length(chars))::int, 1); end loop;
    begin
      insert into challenge_rooms(code, owner, owner_name, qtxt, target, mode)
      values (c, v_player, nm, j, greatest(coalesce(p_target,0),0), coalesce(nullif(trim(p_mode),''),'quiz'));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;

revoke all on function challenge_create(text,text,integer,text) from public;
grant execute on function challenge_create(text,text,integer,text) to anon, authenticated;

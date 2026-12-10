-- 025: trim default Supabase grants that the game never uses.
-- anon/authenticated only ever reach the data through the SECURITY DEFINER RPCs,
-- so TRUNCATE / REFERENCES / TRIGGER on the tables are dead weight (and TRUNCATE
-- bypasses RLS). The trigger helper functions do not need a public EXECUTE grant either.
do $$
declare t record;
begin
  for t in select tablename from pg_tables where schemaname='public'
  loop
    execute format('revoke truncate, references, trigger on public.%I from anon, authenticated', t.tablename);
  end loop;
end $$;

revoke execute on function public._qrating(text,text) from anon, authenticated, public;
revoke execute on function public._submit_quiz_log() from anon, authenticated, public;

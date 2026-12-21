-- question_reports had no INSERT grant for anon/authenticated, so the in-app
-- report button failed silently. Allow inserts only (RLS policy already exists).
grant insert on public.question_reports to anon, authenticated;

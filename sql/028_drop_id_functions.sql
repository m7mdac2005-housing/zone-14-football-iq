-- ZONE 14 IQ - auth step 3: close the id-trusting path now that the client sends tokens (v126+).
-- daily_status, get_missions, _log and _pick_q stay for internal reuse by the *_v2 functions,
-- but the client can no longer execute them.

revoke all on function public._log(p_player uuid, p_answers integer, p_correct integer, p_duels integer, p_wins integer, p_daily integer, p_xp integer) from public;
revoke all on function public._log(p_player uuid, p_answers integer, p_correct integer, p_duels integer, p_wins integer, p_daily integer, p_xp integer) from anon, authenticated;
revoke all on function public._pick_q(p_player uuid, p_limit integer, p_diff integer, p_cat text) from public;
revoke all on function public._pick_q(p_player uuid, p_limit integer, p_diff integer, p_cat text) from anon, authenticated;
drop function if exists public.claim_mission(p_player uuid, p_key text);
drop function if exists public.create_bot_duel(p_player uuid, p_level integer);
drop function if exists public.create_duel_ex(p_player uuid, p_cat text, p_diff integer);
drop function if exists public.create_duel(p_player uuid);
revoke all on function public.daily_status(p_player uuid) from public;
revoke all on function public.daily_status(p_player uuid) from anon, authenticated;
drop function if exists public.duel_answer(p_player uuid, p_code text, p_idx integer, p_ans text);
drop function if exists public.duel_state(p_player uuid, p_code text);
revoke all on function public.get_missions(p_player uuid) from public;
revoke all on function public.get_missions(p_player uuid) from anon, authenticated;
drop function if exists public.join_duel(p_player uuid, p_code text);
drop function if exists public.league_board(p_player uuid, p_code text, p_period text);
drop function if exists public.league_create(p_player uuid, p_name text);
drop function if exists public.league_join(p_player uuid, p_code text);
drop function if exists public.league_leave(p_player uuid, p_code text);
drop function if exists public.league_my(p_player uuid);
drop function if exists public.party_answer(p_player uuid, p_code text, p_idx integer, p_ans text);
drop function if exists public.party_create(p_player uuid, p_cat text, p_diff integer, p_count integer, p_max integer);
drop function if exists public.party_join(p_player uuid, p_code text);
drop function if exists public.party_start(p_player uuid, p_code text);
drop function if exists public.party_state(p_player uuid, p_code text);
drop function if exists public.seen_sync(p_player uuid, p_seen jsonb);
drop function if exists public.submit_daily(p_player uuid, p_answers jsonb);
drop function if exists public.submit_quiz(p_player uuid, p_mode text, p_answers jsonb);
drop function if exists public.login(text,text);
drop function if exists public.signup(text,text);

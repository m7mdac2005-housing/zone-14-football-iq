-- weekly / monthly / all-time ranking by specialty (quiz, tactical, all). Points = server-recorded score gains.
create or replace function public.specialty_board(p_period text, p_mode text)
returns table(username text, pts bigint, games bigint, rating integer)
language sql security definer set search_path = public as $$
 select p.username, sum(s.score)::bigint, count(*)::bigint, p.rating
 from scores s join players p on p.id = s.player_id
 where (p_mode = 'all' or s.mode = p_mode)
   and s.created_at >= (case p_period
        when 'week'  then date_trunc('week',  now())
        when 'month' then date_trunc('month', now())
        else 'epoch'::timestamptz end)
 group by p.id, p.username, p.rating
 order by 2 desc, 3 desc limit 50 $$;
grant execute on function public.specialty_board(text,text) to anon, authenticated;

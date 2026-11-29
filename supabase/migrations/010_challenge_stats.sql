-- Challenge statistics: how many students solved each challenge and who was first.
-- Run this SQL in the Supabase Dashboard -> SQL Editor AFTER 009_friends.sql.
--
-- Privacy rules (users are minors):
-- 1. Returns only a challenge slug, a number and one username. Usernames and solved
--    challenges are already public on the leaderboard and on profiles.
-- 2. No ids, real names, e-mails, classes or times are returned.

create or replace function public.get_challenge_stats()
returns table (
  slug text,
  solves_count bigint,
  first_solver text
)
language sql
stable
security definer
set search_path = public
as $$
  select
    s.challenge_slug as slug,
    count(*) as solves_count,
    (array_agg(p.username order by s.solved_at asc, p.created_at asc))[1] as first_solver
  from public.challenge_solves s
  join public.profiles p on p.id = s.user_id
  group by s.challenge_slug;
$$;

revoke all on function public.get_challenge_stats() from public;
grant execute on function public.get_challenge_stats() to anon, authenticated;

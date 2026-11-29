-- Friends: a student can follow other students and see a "Do'stlar" leaderboard.
-- Run this SQL in the Supabase Dashboard -> SQL Editor AFTER 008_fix_flag_race.sql.
--
-- Privacy rules (users are minors):
-- 1. The table cannot be read or written from the browser at all (RLS on, no policies,
--    and all table rights revoked). Only the functions below touch it.
-- 2. Functions never return ids, real names, e-mails, class or school: only
--    username, level, xp and solve count, which the public leaderboard already shows.
-- 3. Nobody can see who follows them or whom somebody else follows.
-- 4. No messages, no notifications. At most 100 follows per student.

create table if not exists public.follows (
  follower_id uuid not null references auth.users (id) on delete cascade,
  followee_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, followee_id),
  constraint follows_not_self check (follower_id <> followee_id)
);

alter table public.follows enable row level security;
revoke all on table public.follows from public, anon, authenticated;

-- 1. Follow by username -> 'followed' | 'not_found' | 'self' | 'limit' | 'unauthorized'
create or replace function public.follow_user(target_username text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_target uuid;
begin
  if v_uid is null then
    return 'unauthorized';
  end if;

  select p.id into v_target from public.profiles p where p.username = target_username;
  if v_target is null then
    return 'not_found';
  end if;
  if v_target = v_uid then
    return 'self';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('follow_user:' || v_uid::text, 0));
  if (select count(*) from public.follows f where f.follower_id = v_uid) >= 100 then
    return 'limit';
  end if;

  insert into public.follows (follower_id, followee_id)
  values (v_uid, v_target)
  on conflict do nothing;
  return 'followed';
end;
$$;

-- 2. Unfollow by username -> 'unfollowed' | 'unauthorized'
create or replace function public.unfollow_user(target_username text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    return 'unauthorized';
  end if;
  delete from public.follows f
  using public.profiles p
  where f.follower_id = v_uid
    and f.followee_id = p.id
    and p.username = target_username;
  return 'unfollowed';
end;
$$;

-- 3. Do I follow this username? (only ever about the caller's own list)
create or replace function public.is_following(target_username text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.follows f
    join public.profiles p on p.id = f.followee_id
    where f.follower_id = auth.uid()
      and p.username = target_username
  );
$$;

-- 4. Leaderboard: me + the students I follow
create or replace function public.get_leaderboard_friends(p_limit integer default 100)
returns table (
  rank_num bigint,
  username text,
  level integer,
  xp integer,
  solves_count bigint
)
language sql
stable
security definer
set search_path = public
as $$
  with circle as (
    select auth.uid() as id
    union
    select f.followee_id from public.follows f where f.follower_id = auth.uid()
  )
  select
    row_number() over (order by p.xp desc, p.level desc, p.created_at asc) as rank_num,
    p.username,
    p.level,
    p.xp,
    count(s.challenge_slug) as solves_count
  from circle c
  join public.profiles p on p.id = c.id
  left join public.challenge_solves s on s.user_id = p.id
  group by p.id, p.username, p.level, p.xp, p.created_at
  order by p.xp desc, p.level desc, p.created_at asc
  limit least(greatest(coalesce(p_limit, 100), 1), 101);
$$;

revoke all on function public.follow_user(text) from public, anon;
revoke all on function public.unfollow_user(text) from public, anon;
revoke all on function public.is_following(text) from public, anon;
revoke all on function public.get_leaderboard_friends(integer) from public, anon;
grant execute on function public.follow_user(text) to authenticated;
grant execute on function public.unfollow_user(text) to authenticated;
grant execute on function public.is_following(text) to authenticated;
grant execute on function public.get_leaderboard_friends(integer) to authenticated;

-- SECURITY FIX: parallel correct submissions could add XP more than once.
-- Run this SQL in the Supabase Dashboard -> SQL Editor AFTER 007_reverse_challenges.sql.
--
-- The bug (in 003/004): submit_ctf_flag first CHECKED "already solved?", then inserted
-- the solve with "on conflict do nothing", then ALWAYS added XP. Several requests sent at
-- the same moment could all pass the check; only one solve row was saved, but every
-- request added XP. The 5-per-minute limit had the same gap.
--
-- The fix:
--   1. pg_advisory_xact_lock: one student's submissions run one after another.
--   2. XP is added ONLY when this call really inserted the solve row.
-- Nothing else changes (same limit, hint costs, hashing, permissions).

create or replace function public.submit_ctf_flag(
  p_slug text,
  p_flag text
)
returns table (
  status text,
  points_awarded integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_expected_hash text;
  v_submitted_hash text;
  v_base_points integer;
  v_recent_attempts integer;
  v_hint_cost integer;
  v_awarded integer;
  v_inserted integer;
begin
  if v_uid is null then
    return query select 'unauthorized'::text, 0;
    return;
  end if;

  if p_flag is null or char_length(p_flag) > 200 or char_length(trim(p_flag)) = 0 then
    return query select 'wrong'::text, 0;
    return;
  end if;

  -- One submission at a time per student (released when the transaction ends).
  perform pg_advisory_xact_lock(hashtextextended('submit_ctf_flag:' || v_uid::text, 0));

  select c.flag_sha256, c.points into v_expected_hash, v_base_points
  from public.ctf_challenges c
  where c.slug = p_slug;

  if v_expected_hash is null then
    return query select 'not_found'::text, 0;
    return;
  end if;

  -- Enforce max 5 attempts per minute per user
  select count(*) into v_recent_attempts
  from public.challenge_attempts a
  where a.user_id = v_uid
    and a.attempted_at > now() - interval '60 seconds';

  if v_recent_attempts >= 5 then
    return query select 'rate_limited'::text, 0;
    return;
  end if;

  if exists (
    select 1 from public.challenge_solves s
    where s.user_id = v_uid and s.challenge_slug = p_slug
  ) then
    return query select 'already_solved'::text, 0;
    return;
  end if;

  v_submitted_hash := encode(extensions.digest(trim(p_flag), 'sha256'), 'hex');

  if v_submitted_hash <> v_expected_hash then
    insert into public.challenge_attempts (user_id, challenge_slug, is_correct)
    values (v_uid, p_slug, false);
    return query select 'wrong'::text, 0;
    return;
  end if;

  insert into public.challenge_attempts (user_id, challenge_slug, is_correct)
  values (v_uid, p_slug, true);

  select coalesce(sum(h.cost), 0) into v_hint_cost
  from public.challenge_hint_unlocks h
  where h.user_id = v_uid and h.challenge_slug = p_slug;

  v_awarded := greatest(0, v_base_points - v_hint_cost);

  insert into public.challenge_solves (user_id, challenge_slug, points_awarded)
  values (v_uid, p_slug, v_awarded)
  on conflict (user_id, challenge_slug) do nothing;

  -- XP only if THIS call created the solve (never twice for one challenge).
  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then
    return query select 'already_solved'::text, 0;
    return;
  end if;

  update public.profiles
  set
    xp = xp + v_awarded,
    level = public.calculate_level(xp + v_awarded)
  where id = v_uid;

  return query select 'correct'::text, v_awarded;
end;
$$;

revoke all on function public.submit_ctf_flag(text, text) from public, anon;
grant execute on function public.submit_ctf_flag(text, text) to authenticated;

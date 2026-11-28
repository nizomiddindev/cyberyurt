-- 2 Reverse challenges that are solvable in the browser terminal (2026-11-28).
-- Run this SQL in the Supabase Dashboard -> SQL Editor AFTER 006_more_challenges.sql.
-- Contains ONLY SHA-256 hashes, points and hint costs (never plaintext flags).

insert into public.ctf_challenges (slug, flag_sha256, points, hints_json)
values
  ('parol-qayerda', '30ce2ad12cf577477cd51d360de9ce634f669f65f592d4f1f0dd07b4fc1d6fb7', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":30}]'::jsonb),
  ('teskari-tekshiruv', '58e6731614d755732a9c5f7e5c11f215987f3dff290503d903f697977c6f3749', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":50}]'::jsonb)
on conflict (slug) do update set
  flag_sha256 = excluded.flag_sha256,
  points = excluded.points,
  hints_json = excluded.hints_json;

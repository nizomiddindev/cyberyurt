-- 20 new CTF challenges: Batch 1 (Kriptografiya 8, Forensika 6, Reverse 6).
-- Run this SQL in the Supabase Dashboard -> SQL Editor AFTER previous challenge migrations.
-- Contains ONLY SHA-256 hashes, points and hint costs (never plaintext flags).

insert into public.ctf_challenges (slug, flag_sha256, points, hints_json)
values
  ('klub-kundaligi', 'd2164f05a9739de1c151aa6edec85580ec8295aab0eb361b736c76ae7eca4f75', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('ikkilik-xabar', '80ca39eefa0f8a0432db289749dc934f5459ba1ebce32ed2563a3dd9a8838440', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('polibiy-jadvali', 'dc1e802c3b7ffe34dc0f8106ae7e509fdf289a64f44033a00f7b42363212c25d', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('bitta-bayt-xor', '83933401cced855608d367d7b6fc97a051366f37d8c6ef7149f3f61d7cbb47c1', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('panjara-shifri', '766321ab1538205df688358ac3927c22c9ed0634f1d4d59695b49cbdab691c0d', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('tuzli-xesh', '06e0d451039fcb131a2aff487193b23b58fcadabd015e80370f9ebd3aaa3f881', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('yolgondakam-qatlam', '4fc4f6a42dff1d44c2ca0822936abbc95bd79e5c382f41cd78670345b6b6c7c1', 300, '[{"id":"h1","cost":40},{"id":"h2","cost":65}]'::jsonb),
  ('kitob-shifri', 'ea5ef571092bac42e2ee2e4b24022f50c5e141d5173f598e92230b83e20066b4', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('ikki-kengaytma', '37e8fa31de6787251f1b57765a096be3f4e78a797f3e3a1d6572fee137753a61', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('pochta-ilovasi', '691c9d37ed9fea03703be8de0478decc2829795c31358e6253f429a1106113eb', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('brauzer-tarixi', 'e393336075242acfc97f4d3797c5c70798bfb6168451bf11ed7e98f932b8d162', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('sehrli-bayt-ovi', 'db7ddb485cddf2b8f11d208fedbcf4e06befde977ba8606065af8b782259146e', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('zaxira-farqi', 'fb290eb8fc4e16828e35edf2d0943ea9ccf1a8c7a9975637f08e8810c3a7c98b', 300, '[{"id":"h1","cost":40},{"id":"h2","cost":65}]'::jsonb),
  ('sochilgan-jurnal', 'fd1d9ead2b052ad9a5543abdd285722f829fd6a2dd034d84c6e804b00ed92b10', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('juft-almashtirish', 'b736a33192a5e1295c32584685953ea96567ca828bbe036278697e050a8211d5', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('ikki-qismli-kalit', '1cecd5cfc13cffb28d21ef93a2fc0293dcfd29bd26c9e78a0ed2c736bde64f53', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('jadval-almashtirish', '4eb12a005531ac91a180b98839b66ff3713f3fb3876a4a5994d44fe428e31856', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('indeks-xor-qulf', '0de904cfe5c638937398617fa5dfe73c69fde77d4058a876e0e6ed47cba2dd82', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('arifmetik-qulf', '6d83dddce98d9675f97613966167fcf4f791a53394f3a622fa3d714865de6b7e', 300, '[{"id":"h1","cost":40},{"id":"h2","cost":65}]'::jsonb),
  ('holat-mashinasi', 'ec1eb8adb34e67913c8cbf7786441a88ad9673fe5bcc40e7bb5fa9696759c6fa', 400, '[{"id":"h1","cost":50},{"id":"h2","cost":80}]'::jsonb)
on conflict (slug) do update set
  flag_sha256 = excluded.flag_sha256,
  points = excluded.points,
  hints_json = excluded.hints_json;

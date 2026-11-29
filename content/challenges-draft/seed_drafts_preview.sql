-- Preview SQL for the drafts still in content/challenges-draft/.
-- Do NOT run until you move the matching challenge folders into content/challenges/.
-- Contains ONLY SHA-256 hashes (never plaintext flags).
-- The other 13 drafts were promoted on 2026-11-28 (see supabase/migrations/006_more_challenges.sql).
-- The first 3 stay programming-only drafts; the next 20 are shell-solvable drafts.

insert into public.ctf_challenges (slug, flag_sha256, points, hints_json)
values
  ('xor-kalit', 'a27d31269bea03d3f774086ff2e7afeef6ceb413ace2c8e600f7a26dc853249d', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":50}]'::jsonb),
  ('oddiy-tekshiruv', 'c5618b8279db3b11d2758ee43ee5881e82f030d0e3865c228c410505f76bbf05', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":45}]'::jsonb),
  ('bayt-qulf', '67af952ac258a48a49b9fab9152f32a7667b8ccece02ff55173152031b13e2aa', 400, '[{"id":"h1","cost":50},{"id":"h2","cost":75}]'::jsonb),
  ('atbash-xat', 'e3bbfcb48e61a6625a48413727c80c52fecd4945d20d85279e34116efac86c09', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('ustun-shifri', '7c3ca7b861ce47c5e53adfd629c284b6b6a20c61b1a3153045b20d0b28a32e75', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('morze-aloqa', '33929ce2f43b8df51a37748beb6b733f1706f285ae0a2ef5496c251ec82f13d4', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('buzuq-sarlavha', '2136db11c351d3a66f917485b44ac947f98b5ce1e53f743c662a18c035f38eef', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('butunlik-tekshiruvi', '100433613a7af754470d31c4ec1d49ace5b745d2ff46edb9ea10b1b168dc71df', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('git-izlari', '67430e162d5bab737da8fc99b528faa70bb20c9c80dc0f07accfd60f8b0b6d6f', 300, '[{"id":"h1","cost":40},{"id":"h2","cost":65}]'::jsonb),
  ('robots-yoli', '1ea8f5f1fd81e7feafe650a742b466e63a94d6eef74453e59eef39860f281887', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('sarlavha-siri', '15501b3f822a6b5f8200e9c4bac30c3ccb31ce1c3717c18b6d21fe3f58a20034', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('sqli-izlari', 'af912432bd9ccd62462c715e24b69e549c4cfb705dcf6be82096578a76afad4c', 300, '[{"id":"h1","cost":40},{"id":"h2","cost":65}]'::jsonb),
  ('yashirin-nuqta', '1256c2687b512aa19ebe47cf312208fd48a1f29bbf07873473fd6c28447ca4b1', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('noyob-tashrif', 'de6842fddb77e913905b3b31cd9b857bf5ff7ae06c4a221c39ebef4bf2af11c8', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('satr-kaliti', 'e624cc1593600b67728d8fffb01c88cc5a540742cb8fbb710da8c399ac9b6ea1', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":50}]'::jsonb),
  ('port-skaner', '56a1d2b46f4881ae113c48895bc066b3b1187f4c0cfec314a7138bc16601735f', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('arp-soxtakor', '23cc4d4de1c8f3a97859926f9da448bb9e8548040e65b9c63d796253cf6ea23d', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('parol-xesh', 'cbc0014096b0537a949847b5e322911b95dd71d44273283e4f8d2f3813687d77', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('exif-izquvar', 'a5a4cb5a7d78da7d88b70afdcceae5c871aa9e80dfaed004a50251a215676e4c', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('subdomen-xaritasi', '1d9aebf9af3e7c3db57ce3a575fdd61c1b40a85beecf925714b4c19d05cf75f6', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('almashtirish-qulfi', 'ba38b2d3dcb8f08e0643624a0c190be4cc8514b3b8ee1991750583a7fda3842c', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('konveyer-tekshiruv', 'e2f6cd7b60511f552978a74ab875f0643b03710603966dec334813222f55e256', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('soxta-pochta-sarlavha', 'e3804ed7b169476affe1a216e0db6a19d57622c533088269e95915b0915f30b1', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb)
on conflict (slug) do update set
  flag_sha256 = excluded.flag_sha256,
  points = excluded.points,
  hints_json = excluded.hints_json;

-- 20 new CTF challenges (batch 2: Linux 5, Veb 5, Tarmoq 4, OSINT 3, Fishing 3).
-- Run this SQL in the Supabase Dashboard -> SQL Editor AFTER previous migrations.
-- Contains ONLY SHA-256 hashes, points and hint costs (never plaintext flags).

insert into public.ctf_challenges (slug, flag_sha256, points, hints_json)
values
  ('ruxsat-xatosi', 'e114f865afd85d1647c606c32dc426c9134803b60e98b361055b0b754eee99aa', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('yashirin-cron', 'f7267a586f47eb84cf79b3020c80c650420d8cfe812ecadcae41e680ecd0d4af', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('zanjir-izlari', '182a4e74b085b73a65c21298b4acba83cb86b82fd1f9f0fcb1ef8e6dfd7f2d4b', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('sessiya-hisobi', '8ba57be84acf5b98e69486de6515b2525031d34fca1217b14c5bff8331f0656b', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('har-oninchi-qator', '9c1bfef6cbd9f81fd417ea6c3897c67fe8802935e6786a18358cb08042d3ffcf', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('izohdagi-api', 'ee48cd216ba077bdd208054acad64b5cc0e85ef9b0b02e0acbcdd2da4613f65a', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('zaif-kuki', 'e9cc6364996cdcf0459a4d6fdeca7e34939990790b74e47a8e84ef95626ed7a5', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('sarlavha-qalqoni', 'a26907aa64019d91da5fb4800240aa819592dfa82a9324cf37fd7c2fec43022e', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('yol-buzilishi', '3d2d2ed4aeed81db826a7c649f930a88e1e182dccc85c7707a2b006e65833fa3', 300, '[{"id":"h1","cost":40},{"id":"h2","cost":65}]'::jsonb),
  ('idor-izquvar', '35d18994392b8762b061b4f162dd239063b68b92b1172d69a4c7852369a77ef2', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('ochiq-ftp', '293ea72f70068808804b78b88ab3d0d1363755ef41f4267c24cca79b8307cae0', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('port-taqillatish', 'eefaadcb343e19de435e8f91008f072f46de449f7369210f0e704f7e7b2f1e81', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('mayoq-signali', '2b562a6ef54179d4d11273a1da2b0864857f29971b1361dcd8ec614b9e80a4c7', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('ttl-sirli-iz', '09329e0edb88be43e38a4ccdfbfc221f5e9b62d233b1e8d717d942734f35e68f', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb),
  ('arxiv-sahifa', '72d91526ccbb6b0caa018f7d7c824ee27826d8177844520655ac2f115d70e1f1', 150, '[{"id":"h1","cost":20},{"id":"h2","cost":35}]'::jsonb),
  ('taxallus-izidan', '17dd9175aa4304af0cb39d80348cbd59805ff4034bcff4e62ec41a5173248490', 250, '[{"id":"h1","cost":30},{"id":"h2","cost":55}]'::jsonb),
  ('jadval-va-surat', '2a20220b9870f63f0f88fa959d6fb744335e9d071f01f7c3b89251103f26dfe4', 400, '[{"id":"h1","cost":50},{"id":"h2","cost":80}]'::jsonb),
  ('oxshash-domen', '3fab0d1cfee6b483deb52b5bb1c161675bef31190fd4026662aa19d671cda1a7', 100, '[{"id":"h1","cost":15},{"id":"h2","cost":30}]'::jsonb),
  ('dkim-va-spf', '6f2c420babdace5c5901c614f07ae99276e64ea16be5db6adf68e8415b4c0c4e', 200, '[{"id":"h1","cost":25},{"id":"h2","cost":45}]'::jsonb),
  ('yonaltirish-zanjiri', '58d79bb4521e07b05a48477d7f3e7743efec6003a9d31bfa46b719b615a9c575', 350, '[{"id":"h1","cost":45},{"id":"h2","cost":70}]'::jsonb)
on conflict (slug) do update set
  flag_sha256 = excluded.flag_sha256,
  points = excluded.points,
  hints_json = excluded.hints_json;

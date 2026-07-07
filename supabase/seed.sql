-- ============================================================================
-- Seed data (PLACEHOLDER — replace phone numbers with real ones before use).
--
-- Rows are attached to a fixed demo org. After you sign in for the first time,
-- link your account to this data by running (with your email):
--
--   update public.profiles
--   set org_id = '00000000-0000-0000-0000-000000000001'
--   where email = 'you@example.com';
--
-- Or point these rows at your own org_id instead. Run this file with the
-- service role (Supabase SQL editor, or `supabase db reset`).
-- ============================================================================

-- Demo org id used by all seed rows.
-- 00000000-0000-0000-0000-000000000001

-- --------------------------------------------------------------------------
-- Targets (phone_e164 are placeholders — put real +90 / +1 numbers here)
-- --------------------------------------------------------------------------
insert into public.targets (brand, website, phone_e164, department, language, monthly_calls, active, org_id) values
  ('SCKTR',     'https://scktr.com',     '+900000000001', 'Satış', 'tr', 3, true, '00000000-0000-0000-0000-000000000001'),
  ('GlobalCTN', 'https://globalctn.com', '+900000000002', 'Satış', 'tr', 3, true, '00000000-0000-0000-0000-000000000001'),
  ('GetCTN',    'https://getctn.com',    '+900000000003', 'Sales', 'en', 3, true, '00000000-0000-0000-0000-000000000001'),
  ('ITR Dubai', 'https://itrdubai.com',  '+900000000004', 'Sales', 'en', 3, true, '00000000-0000-0000-0000-000000000001'),
  ('Verimore',  'https://verimore.com',  '+900000000005', 'Satış', 'tr', 3, true, '00000000-0000-0000-0000-000000000001')
on conflict do nothing;

-- --------------------------------------------------------------------------
-- Scenarios (1 TR + 1 EN). rubric weights sum to 100.
-- --------------------------------------------------------------------------
insert into public.scenarios
  (name, language, persona, goal, opening_line, objections, must_ask, rubric, active, org_id)
values
(
  'TR — Fiyat Odaklı Alıcı',
  'tr',
  'Küçük bir lojistik firmasının satın alma sorumlususun. Kararlı ama temkinlisin; bütçe hassasiyetin var ve rakip tekliflerini biliyorsun.',
  'Fiyat, kampanya, kurulum süresi ve sözleşme şartlarını netleştirip temsilcinin satış becerisini test etmek.',
  'Merhaba, hizmetiniz hakkında bilgi almak istiyordum. Fiyatlandırma nasıl işliyor?',
  '["pahalı","rakip daha ucuz","düşüneyim"]'::jsonb,
  '["fiyat","kampanya","kurulum süresi","sözleşme"]'::jsonb,
  '[
    {"key":"karsilama","label":"Karşılama","weight":15},
    {"key":"ihtiyac_analizi","label":"İhtiyaç Analizi","weight":20},
    {"key":"urun_bilgisi","label":"Ürün Bilgisi","weight":20},
    {"key":"itiraz_yonetimi","label":"İtiraz Yönetimi","weight":20},
    {"key":"kapanis","label":"Kapanış","weight":15},
    {"key":"ton","label":"Ton & Profesyonellik","weight":10}
  ]'::jsonb,
  true,
  '00000000-0000-0000-0000-000000000001'
),
(
  'EN — Price-Focused Buyer',
  'en',
  'You are the procurement lead at a small logistics company. Decisive but cautious, budget-sensitive, and aware of competitor offers.',
  'Clarify price, promotions, setup time and contract terms while testing the rep''s selling skills.',
  'Hi, I wanted to learn more about your service. How does your pricing work?',
  '["too expensive","competitor is cheaper","let me think about it"]'::jsonb,
  '["price","promotion","setup time","contract"]'::jsonb,
  '[
    {"key":"karsilama","label":"Greeting","weight":15},
    {"key":"ihtiyac_analizi","label":"Needs Analysis","weight":20},
    {"key":"urun_bilgisi","label":"Product Knowledge","weight":20},
    {"key":"itiraz_yonetimi","label":"Objection Handling","weight":20},
    {"key":"kapanis","label":"Closing","weight":15},
    {"key":"ton","label":"Tone & Professionalism","weight":10}
  ]'::jsonb,
  true,
  '00000000-0000-0000-0000-000000000001'
)
on conflict do nothing;

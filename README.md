# Gizli Müşteri Voice Agent (Mystery Shopper Voice Agent)

Bir şirketin kendi satış numaralarını **AI ile arayıp** satış ekibini test eden,
ardından çağrıyı **OpenRouter (Gemini) ile otomatik puanlayan** gizli müşteri (mystery
shopper) SaaS MVP'si.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind + shadcn/ui ·
Supabase (Postgres/Auth/Storage) · Vapi (outbound voice) · OpenRouter/Gemini
(audit) · Coolify.

```
Hedef numara ──► Vapi outbound (senaryo değişkenleriyle) ──► satış temsilcisi
                                   │
                        end-of-call-report webhook
                                   │
          transkript + kayıt + maliyet ──► Supabase ──► OpenRouter audit ──► skor + rubrik
```

---

## 1) Kurulum Öncesi — Hesap Adımları

Aşağıdaki hesapları açıp anahtarları toplayın (hepsinin ücretsiz başlangıç
katmanı var):

### a. Supabase
1. [supabase.com](https://supabase.com) → yeni proje.
2. **Project Settings → API**: `Project URL` ve `anon public` anahtarını alın
   (bu repoda hazır — `axycfzarjrqedoushzpj`).
3. Aynı sayfadaki **`service_role`** anahtarını alın → `SUPABASE_SERVICE_KEY`.
   ⚠️ Bu anahtar RLS'i bypass eder; sadece sunucuda kullanılır, tarayıcıya
   sızdırmayın. İlk kullanımdan sonra **rotate** edin.

### b. Vapi
1. [vapi.ai](https://vapi.ai) → hesap.
2. **Settings → API Keys** → `VAPI_API_KEY`.
3. Assistant zaten kurulu: `VAPI_ASSISTANT_ID = 790a7edf-39ca-4895-949b-308575620190`.
   - Assistant'ın **system prompt'u** senaryo değişkenlerini kullanmalı:
     `{{persona}}`, `{{goal}}`, `{{opening_line}}`, `{{must_ask}}`,
     `{{objections}}`, `{{language}}`.
   - Assistant **Server URL**'ini `https://<uygulama-adresi>/api/vapi/webhook`
     olarak ayarlayın ve bir **Server URL Secret** girin → `VAPI_WEBHOOK_SECRET`.
4. **Phone Numbers** → bir numara satın alın / bağlayın → `VAPI_PHONE_NUMBER_ID`.

### c. OpenRouter (audit motoru)
1. [openrouter.ai/keys](https://openrouter.ai/keys) → key oluştur → `OPENROUTER_API_KEY`.
2. Birkaç $ kredi yükle (audit başına ~$0.002 → $10 ≈ 5000 audit).
3. Varsayılan model `google/gemini-2.5-flash` (ucuz, güvenilir, Türkçe iyi,
   JSON çıktı). `OPENROUTER_MODEL` ile değiştirilebilir
   (`google/gemini-2.5-flash-lite`, `openai/gpt-4o-mini`, `deepseek/deepseek-chat`…).
   > Not: OpenRouter'ın `:free` modelleri sık sık rate-limit (429) verir —
   > güvenilir pipeline için ucuz paralı bir model kullanın.

### d. CRON_SECRET
Rastgele bir değer üretin (cron route'unu korur):
```bash
openssl rand -hex 32
```

---

## 2) Ortam Değişkenleri

`.env.example` dosyasını `.env.local`'e kopyalayıp gizli alanları doldurun:

```bash
cp .env.example .env.local
```

| Değişken | Açıklama |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Hazır geldi |
| `SUPABASE_SERVICE_KEY` | Supabase service_role (gizli) |
| `VAPI_API_KEY` | Vapi API anahtarı |
| `VAPI_ASSISTANT_ID` | Hazır geldi |
| `VAPI_PHONE_NUMBER_ID` | Vapi telefon numarası ID'si |
| `VAPI_WEBHOOK_SECRET` | Webhook doğrulama secret'ı (opsiyonel ama önerilir) |
| `OPENROUTER_API_KEY` | OpenRouter anahtarı |
| `OPENROUTER_MODEL` | Varsayılan `google/gemini-2.5-flash` |
| `CRON_SECRET` | Rastgele değer |
| `NEXT_PUBLIC_SITE_URL` | Local: `http://localhost:3000`, prod: Vercel URL'iniz |

---

## 3) Veritabanı — Migration & Seed

Migration ve seed'i uygulamanın iki yolu var:

### Yol A — Supabase SQL Editor (en hızlı)
1. Supabase Dashboard → **SQL Editor**.
2. `supabase/migrations/0001_init.sql` içeriğini yapıştırıp çalıştırın
   (tablolar, RLS, storage bucket, signup trigger).
3. `supabase/seed.sql` içeriğini yapıştırıp çalıştırın (placeholder hedefler +
   2 senaryo). **Gerçek telefon numaralarıyla değiştirin.**

### Yol B — Supabase CLI
```bash
npm i -g supabase
supabase link --project-ref axycfzarjrqedoushzpj
supabase db push          # migration'ları uygular
psql "$DATABASE_URL" -f supabase/seed.sql   # veya SQL editor'den seed
```

### Seed verisini hesabınıza bağlama
Seed satırları sabit bir demo org'a bağlıdır. **İlk kez giriş yaptıktan sonra**
kendi profilinizi bu org'a bağlayın (SQL Editor'de):
```sql
update public.profiles
set org_id = '00000000-0000-0000-0000-000000000001'
where email = 'siz@sirket.com';
```
> Her yeni kullanıcı signup'ta otomatik olarak kendi `org_id`'sini alır
> (izolasyon). Seed'i görmek için yukarıdaki eşlemeyi yapın veya seed satırlarını
> kendi org'unuza gönderin.

---

## 4) Lokal Çalıştırma

```bash
npm install
npm run dev
```
→ [http://localhost:3000](http://localhost:3000)

1. `/login` → e-posta girin → **sihirli bağlantı** (magic link) gelen kutunuza
   düşer → tıklayın → dashboard'a yönlenir.
2. **Targets** ve **Scenarios** sayfalarından veri ekleyin (veya seed'i bağlayın).

### Webhook'u lokalde test etmek
Vapi webhook'unun lokal makinenize ulaşması için bir tünel gerekir:
```bash
npx localtunnel --port 3000     # veya ngrok http 3000
```
Çıkan URL'i Vapi Assistant **Server URL** alanına
`https://<tunnel>/api/vapi/webhook` olarak girin.

### Cron'u lokalde test etmek (dry-run)
```bash
curl -X POST "http://localhost:3000/api/calls/schedule?dry=1" \
  -H "Authorization: Bearer <CRON_SECRET>"
```
`dry=1` gerçek arama YAPMAZ; sadece hangi hedeflerin uygun olduğunu döndürür.
Gerçek arama için `?dry=1`'i kaldırın (Vapi kredisi harcanır).

Bir aramayı elle yeniden puanlamak:
```bash
curl -X POST "http://localhost:3000/api/audits/<CALL_ID>" \
  -H "Authorization: Bearer <CRON_SECRET>"
```

---

## 5) Coolify'a Deploy

Proje bir **standalone Dockerfile** ile gelir; Coolify bunu otomatik algılar.

1. **Kaynak:** Coolify → *New Resource* → *Private/Public Repository* →
   `alierenarsln/mystery-voice-agent`, branch `main`. **Build Pack: Dockerfile**.
2. **Port:** `3000` (Dockerfile `EXPOSE 3000`, `HOSTNAME=0.0.0.0`).
3. **Domain:** bir FQDN atayın ve HTTPS'i açın (ör. `https://mvs.alanadınız.com`).
4. **Environment Variables** (Coolify → *Environment Variables*):
   `.env.local`'deki tüm değişkenleri girin. `NEXT_PUBLIC_SITE_URL`'i Coolify
   domain'iniz yapın.
   > ⚠️ **Build-time değişkenler:** `NEXT_PUBLIC_SUPABASE_URL`,
   > `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` client bundle'a
   > **build sırasında** gömülür. Coolify'da bu üçünü **"Build Variable / Build
   > Time"** olarak işaretleyin — Dockerfile bunları `ARG` olarak alır. Aksi
   > halde tarayıcı Supabase'e bağlanamaz.
5. **Supabase Auth → URL Configuration:** Site URL + Redirect URLs'e domain'inizi
   ve `https://<domain>/auth/callback` ekleyin.
6. **Vapi Assistant → Server URL:** `https://<domain>/api/vapi/webhook` + bir
   secret (aynı değeri `VAPI_WEBHOOK_SECRET`'e girin).
7. **Deploy** edin. Her `git push` (main) otomatik yeniden deploy tetikler.

### Cron (Coolify Scheduled Task)
Vercel cron yerine Coolify'ın **Scheduled Tasks** özelliğini kullanın:
Uygulama kaynağı → *Scheduled Tasks* → *Add*:
- **Command:**
  ```
  curl -fsS "http://127.0.0.1:3000/api/calls/schedule" -H "Authorization: Bearer $CRON_SECRET"
  ```
- **Frequency:** `0 9 * * *`
- **Container:** uygulama container'ı (curl imajda kurulu).

> **Cron mantığı:** Route her gün çalışır ama her hedef için, ayda ortalama
> `monthly_calls` (2-3) arama olacak şekilde **olasılıksal** karar verir. Böylece
> aramalar aya yayılır, hepsi tek günde yapılmaz. `0 9 * * *` sunucu saatiyle
> 09:00'dur; iş saatine denk gelecek şekilde ayarlayın.

> **Vercel alternatifi:** İsterseniz `vercel.json` da repoda duruyor; Vercel'e
> import edip env'leri girer ve `NEXT_PUBLIC_SITE_URL`'i Vercel URL'i yaparsanız
> cron'u otomatik kurar (Dockerfile'ı yok sayar). İki hedeften birini seçin.

---

## 6) Uçtan Uca Akış

1. Cron (veya manuel `POST /api/calls/schedule`) uygun bir hedef seçer, dil-eşleşen
   bir senaryo bulur, `createOutboundCall` ile Vapi'yi tetikler, `calls` satırını
   `scheduled` durumda açar.
2. Vapi hedefi arar; assistant senaryo değişkenleriyle gizli müşteriyi oynar.
3. Çağrı bitince Vapi `end-of-call-report` webhook'unu gönderir →
   `/api/vapi/webhook` transkript/kayıt/maliyet/süreyi `calls`'a yazar, kaydı
   `recordings` bucket'ına arşivler ve audit'i tetikler.
4. Audit motoru transkripti rubriğe göre OpenRouter (Gemini) ile puanlar → `audits` satırı.
5. Dashboard: KPI'lar, skor trendi, son aramalar; **çağrı detayında** ses
   oynatıcı + renkli transkript + rubrik barları + kırmızı bayraklar.

---

## Proje Yapısı

```
app/
  (auth)/login/            magic-link giriş
  (dashboard)/             genel bakış, targets, scenarios, calls/[id]
  api/vapi/webhook/        end-of-call-report işleyici (imza doğrulamalı)
  api/calls/schedule/      cron: hedef seç + Vapi outbound
  api/audits/[callId]/     transkripti puanla + DB'ye yaz
  auth/callback/           magic-link code exchange
lib/
  supabase.ts  vapi.ts  audit.ts  audit-runner.ts  types.ts  i18n.ts  utils.ts
components/ui/             shadcn-style primitives
supabase/
  migrations/0001_init.sql  seed.sql
middleware.ts              oturum yenileme + route koruması
vercel.json                günlük cron
```

## Güvenlik Notları
- RLS her tabloda açık; izolasyon `org_id` bazlı (`current_org_id()` fonksiyonu).
- `SUPABASE_SERVICE_KEY`, `VAPI_API_KEY`, `OPENROUTER_API_KEY` **yalnızca**
  sunucu tarafı (`/api/*`, `lib/*` server) kodunda kullanılır.
- `recordings` bucket'ı private; kullanıcılar sadece kendi org path'lerini okur.
- Webhook `x-vapi-secret` ile doğrulanır; cron `CRON_SECRET` ile korunur.
```

# n8n Workflows — Bekleyen 4 ürünün orkestrasyonu

Bu klasördeki JSON'lar **import-hazır** n8n workflow'larıdır. Her biri satılabilir ürünlerden birinin otomasyonunu çalıştırır. Vapi asistanları zaten oluşturuldu; ID'leri workflow'lara gömülü.

## İçe aktarma
n8n → **Workflows → Import from File** (veya sağ üst **⋯ → Import from File**) → ilgili `.json`.

## Gerekli n8n environment değişkenleri
n8n → **Settings → Environments/Variables** (self-host'ta `.env` veya `N8N_...`):

| Değişken | Değer |
|---|---|
| `SUPABASE_URL` | `https://axycfzarjrqedoushzpj.supabase.co` |
| `SUPABASE_SERVICE_KEY` | Supabase `service_role` secret |
| `VAPI_API_KEY` | Vapi **private** key |
| `VAPI_PHONE_NUMBER_ID` | Verimor bağlanınca +90 numara id |
| `OPENROUTER_API_KEY` | OpenRouter key (lead + whatsapp) |
| `SLACK_WEBHOOK_URL` | Slack incoming webhook (lead bildirimi) |
| `WHATSAPP_TOKEN` | Meta WhatsApp kalıcı token |
| `WHATSAPP_VERIFY_TOKEN` | Meta webhook doğrulama token'ı (kendin belirle) |
| `CAL_API_KEY` | Cal.com API anahtarı (randevu) |
| `CAL_EVENT_TYPE_ID` | Cal.com event type numarası (randevu) |

## Workflow'lar

| Dosya | Ürün | Tetik | Akış | Gate |
|---|---|---|---|---|
| `01-callback-to-vapi.json` | Web Geri-Arama | Her 2 dk (schedule) | Supabase pending → Vapi arama → status=called | Telefon (Verimor) |
| `02-lead-qualifier-routing.json` | Lead Niteleme | Vapi end-of-call webhook | Transkript → OpenRouter BANT → sıcaksa Slack | Telefon (arama için) |
| `03-whatsapp-agent.json` | WhatsApp Ajanı | Meta webhook (GET doğrula + POST mesaj) | Mesaj → OpenRouter (GetCTN KB) → WhatsApp yanıt | Meta WhatsApp Business API |
| `04-reminder-outbound.json` | Hatırlatma/Takip | Webhook POST `{phone,name,message}` | Vapi arama (mesaj firstMessage override) | Telefon (Verimor) |
| `05-booking-calcom.json` | Randevu/Booking | Vapi tool webhook | tool adına göre: Cal.com müsaitlik / randevu oluştur → Vapi'ye döndür | Cal.com hesabı (+telefon) |
| `06-feedback-survey.json` | Feedback/Anket | Vapi end-of-call webhook | transkript → OpenRouter CSAT/sentiment → Slack | — (telefonsuz da çalışır) |
| `07-elevenlabs-transcript.json` | Transkript Çıkarma | ElevenLabs post-call webhook | yapılandırılmış transkript ([mm:ss]+konuşmacı) → OpenRouter skor/CSAT/özet → Supabase + Slack | — (ElevenLabs konuşması yeter) |
| `08-run-due-cron.json` | Zamanlama cron | Her 5 dk (schedule) | Vercel `/api/calls/run-due` tetikler → planlı aramaları başlatır | CRON_SECRET (Vercel=n8n aynı) |

## Gömülü Vapi asistan ID'leri
- callback-widget: `41b0cb6f-47f0-4c2f-a1d7-7a2ff256a6d6`
- lead-qualifier: `9c891e92-6c19-4599-ac73-661b223b6c1e`
- reminder-agent: `5768797e-caa9-4333-adab-bdc1b703ca8a`

## Bağlama
- **02 (lead):** Vapi lead-qualifier asistanının **Server URL**'ini bu workflow'un Production webhook URL'ine ayarla (`/webhook/lead-qualified`).
- **03 (whatsapp):** Meta Developer → WhatsApp → Configuration → Webhook = `/webhook/whatsapp`, Verify Token = `WHATSAPP_VERIFY_TOKEN`.
- **04 (reminder):** App/CRM/cron bu webhook'a POST eder.

> Sesli akışlar (01, 02, 04) gerçek arama yapmak için **Verimor SIP → Vapi** bağlantısını bekler. WhatsApp (03) Meta hesabı bekler. İkisi de gelince workflow'lar olduğu gibi çalışır.

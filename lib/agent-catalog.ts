// Starter catalog — the voice-agent products distilled from the tutorial
// transcripts + GetCTN's own workflow. Seeded per-org (under the signed-in
// user's org) by the "Load starter catalog" action on /app/agents, so RLS
// makes them visible immediately. Safe to import into client components:
// this is plain data, no secrets.
import type {
  AgentCategory,
  AgentDirection,
  AgentLanguage,
  AgentStatus,
} from "./types";

export interface CatalogEntry {
  key: string;
  name: string;
  description: string;
  category: AgentCategory;
  status: AgentStatus;
  direction: AgentDirection;
  language: AgentLanguage;
  vapi_assistant_id: string | null;
  first_message: string | null;
  system_prompt: string | null;
}

export const STARTER_CATALOG: CatalogEntry[] = [
  // ── A: GetCTN internal ────────────────────────────────────────────────
  {
    key: "getctn-support",
    name: "GetCTN Destek (Eda)",
    description:
      "Gelen müşteri sorularını yanıtlayan destek ajanı: evrak listesi, ödeme yöntemi, süreç ve durum. WhatsApp'taki gerçek soru-cevaplardan beslenir.",
    category: "internal",
    status: "live",
    direction: "inbound",
    language: "both",
    // Vapi asistan id'si "8cfd72f7…" ile başlıyor; tam UUID editörden girilir/çekilir.
    vapi_assistant_id: null,
    first_message:
      "Hello, thank you for calling GetCTN. This is Eda — how can I help you today?",
    system_prompt: null, // "Vapi'den çek" ile canlı prompt yüklenir
  },
  {
    key: "ectn-status",
    name: "ECTN Durum Sorgu",
    description:
      "BL numarasıyla sertifika durumunu anında söyler (under process / draft ready / issued). WhatsApp'ta #1 hacim olan \"Any update?\" sorusunu karşılar.",
    category: "internal",
    status: "live",
    direction: "inbound",
    language: "both",
    vapi_assistant_id: null, // bir Vapi tool'u (check_ectn_status), asistan değil
    first_message: null,
    system_prompt:
      "Bu bir Vapi server-tool'udur (check_ectn_status → /api/ectn-status). Ajanın araç listesine eklenir; müşterinin BL numarasını alıp durumu döndürür.",
  },
  {
    key: "mystery-shopper",
    name: "Gizli Müşteri (Outbound)",
    description:
      "Şirketin kendi satış numaralarını arayıp örtük gizli-müşteri senaryosu uygular; çağrı otomatik transkribe edilip rubriğe göre puanlanır.",
    category: "internal",
    status: "live",
    direction: "outbound",
    language: "both",
    vapi_assistant_id: "790a7edf-39ca-4895-949b-308575620190",
    first_message: "{{opening_line}}",
    system_prompt: null,
  },

  // ── B: Satılabilir ürünler (transkript playbook'undan) ────────────────
  {
    key: "callback-widget",
    name: "Web Geri-Arama Widget'ı",
    description:
      "Web sitesine gömülen \"beni ara\" formu; ziyaretçi numara bırakınca ajan saniyeler içinde geri arar. Lead soğumadan yakalar.",
    category: "sellable",
    status: "planned",
    direction: "outbound",
    language: "both",
    vapi_assistant_id: null,
    first_message:
      "Merhaba, az önce sitemizden geri-arama talebiniz geldi, hemen bağlanıyorum. Nasıl yardımcı olabilirim?",
    system_prompt:
      "Sen bir geri-arama ajanısın. Ziyaretçi web sitesinde ilgi gösterip numara bıraktı. Amacın: ihtiyacını anla, uygun çözümü/randevuyu ayarla, gerekirse insana aktar. Kısa, sıcak, net konuş.",
  },
  {
    key: "lead-qualifier",
    name: "Lead Niteleme Ajanı",
    description:
      "Gelen/giden leadleri BANT (bütçe, yetki, ihtiyaç, zaman) ile niteler, uygun olanları satış ekibine sıcak devreder, uygun olmayanı nazikçe eler.",
    category: "sellable",
    status: "planned",
    direction: "inbound",
    language: "both",
    vapi_assistant_id: null,
    first_message: "Merhaba, size birkaç kısa soru sorup en doğru kişiye yönlendireyim.",
    system_prompt:
      "Sen bir lead niteleme ajanısın. BANT çerçevesiyle (Budget, Authority, Need, Timeline) 4-5 soruda leadi nitele. Uygunsa randevu/aktarım öner, değilse kibarca kapat. Yargılamadan, danışman tonuyla.",
  },
  {
    key: "whatsapp-agent",
    name: "WhatsApp Ajanı",
    description:
      "WhatsApp Business üzerinden yazılı gelen sorulara 7/24 yanıt; sık sorular (evrak, süre, durum) için anında, karmaşıkta insana devreder.",
    category: "sellable",
    status: "planned",
    direction: "inbound",
    language: "both",
    vapi_assistant_id: null,
    first_message: null,
    system_prompt:
      "Sen bir WhatsApp destek ajanısın. Yazılı mesajlara kısa, doğru, resmi-ama-sıcak cevap ver. Bilgi tabanı dışına çıkma; emin değilsen insana aktar. Müşterinin dilinde yanıtla.",
  },
  {
    key: "booking-agent",
    name: "Randevu / Booking Ajanı",
    description:
      "Gelen aramada bilgi tabanından soruları yanıtlar, takvim müsaitliğini kontrol edip randevu oluşturur/erteler ve onay gönderir (Cal.com / Google Calendar). Otel, klinik, restoran, servis gibi dikeylerde aynı makine.",
    category: "sellable",
    status: "planned",
    direction: "inbound",
    language: "both",
    vapi_assistant_id: null,
    first_message: "Merhaba, size nasıl yardımcı olabilirim? Randevu da oluşturabilirim.",
    system_prompt:
      "Sen randevu alan bir gelen-çağrı ajanısın. Önce müşterinin sorusunu bilgi tabanından yanıtla; randevu isterse check_availability aracıyla uygun saatleri sun, seçtiği saati book_appointment aracıyla oluştur, ad-soyad ve e-posta al, onay ver. Asla var olmayan saat uydurma. Kısa, sıcak, net konuş; müşterinin dilinde.",
  },
  {
    key: "feedback-agent",
    name: "Feedback / Anket Ajanı",
    description:
      "Çağrı sonunda müşteri memnuniyetini (CSAT), duygu durumunu ve temaları çıkarır; sonucu ekibe bildirir. Var olan destek/geri-arama akışlarına eklenir.",
    category: "sellable",
    status: "planned",
    direction: "inbound",
    language: "both",
    vapi_assistant_id: null,
    first_message: null,
    system_prompt:
      "Bu bir çağrı-sonu analiz akışıdır (n8n): transkriptten CSAT (1-5), sentiment ve kısa özet çıkarır, ekibe bildirir. Ayrı asistan gerekmez; mevcut asistanın Server URL'ine bağlanır.",
  },
  {
    key: "reminder-agent",
    name: "Hatırlatma / Takip Ajanı",
    description:
      "Randevu, ödeme veya evrak eksiği için otomatik giden hatırlatma araması; onay alır, tarih değişikliğini not eder, ulaşılamayanı işaretler.",
    category: "sellable",
    status: "planned",
    direction: "outbound",
    language: "both",
    vapi_assistant_id: null,
    first_message:
      "Merhaba, {{customer_name}}, size küçük bir hatırlatma için arıyorum.",
    system_prompt:
      "Sen bir hatırlatma ajanısın. Amacın tek bir işi net iletmek: randevu/ödeme/eksik evrak hatırlatması. Onay iste, gerekiyorsa yeniden planla, kısa tut. Rahatsız edici olma.",
  },
];

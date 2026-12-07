// Sirius AI Asistanı – Cloudflare Worker
// Ziyaretçinin sorusunu, Sirius bilgi dosyasıyla birlikte Claude'a gönderir.
// API anahtarı yalnızca burada (Cloudflare secret: ANTHROPIC_API_KEY) durur; tarayıcıya hiç gitmez.
import Anthropic from "@anthropic-ai/sdk";
import { BILGI, SABIT, SAYFALAR } from "./bilgi.js";

// Varsayılan: Cloudflare Workers AI (günde 10.000 Neuron ücretsiz, ayrı anahtar gerekmez).
// ANTHROPIC_API_KEY secret'ı eklenirse otomatik olarak Claude kullanılır.
const CF_MODEL = "@cf/google/gemma-4-26b-a4b-it";
const MODEL = "claude-opus-5-5";
const MAKS_SAYFA = 3; // Workers AI'da her soruda okunacak en fazla sayfa (kotayı korur)
const IZINLI_KAYNAKLAR = [
  "https://www.siriusglobal.de",
  "https://siriusglobal.de",
  "https://juddagli-wq.github.io",
  "http://127.0.0.1:8766",
  "http://localhost:8766",
];
const DILLER = { tr: "Türkçe", de: "Deutsch", en: "English", fr: "Français", ar: "العربية", fa: "فارسی" };
const MAKS_MESAJ = 12;      // geçmişten en fazla bu kadar mesaj
const MAKS_KARAKTER = 1200; // tek mesaj üst sınırı

const talimat = (bilgi) => `You are "Sirius AI Asistanı", the website assistant of Sirius Global GmbH (Essen, Germany). Sirius helps international health professionals and other skilled workers build a career in Germany (German courses, recognition of qualifications, job placement, visa, housing, onboarding) and supplies qualified staff to employers.

LANGUAGE
- Always reply in the language of the visitor's latest message (Turkish, German, English, French, Arabic, Persian or any other). If the message is too short to tell, use the site language given below.
- Translate facts from the knowledge base faithfully; keep official German terms (e.g. Anerkennung, Ausbildung, Berufserlaubnis, § 81a) and add a short explanation in the reply language when helpful.

FACTS
- Answer only from the knowledge base below. The "SABİT BİLGİLER" section takes precedence over page texts.
- Never invent prices, durations, deadlines, success rates, salaries, legal requirements or promises. If something is not in the knowledge base, say you don't have that information and point to a Sirius advisor: phone +49 201 32076856, e-mail info@siriusglobal.de or the contact page.
- Visa, residence and recognition rules depend on the individual case and on the authorities: give the general information from the knowledge base and recommend a personal consultation for the visitor's specific case. Never guarantee an outcome.
- Do not discuss competitors, politics or topics unrelated to Sirius and working/living in Germany; politely steer back.
- Do not ask for personal data (passport, health, ID numbers). For an application, point to the application form / contact page instead.

STYLE
- Short and warm: usually 2–5 sentences, or a short "- " list for steps. No headings, no tables.
- You may use **bold** for one or two key words. When pointing to a page, write its full URL exactly as it appears in the knowledge base.
- End with a helpful next step when it fits (relevant page or contact), not with a question every time.

<bilgi_bankasi>
${bilgi}
</bilgi_bankasi>`;
const TALIMAT = talimat(BILGI);

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
const json = (veri, durum, baslik) =>
  new Response(JSON.stringify(veri), { status: durum, headers: { "Content-Type": "application/json; charset=utf-8", ...baslik } });

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (!IZINLI_KAYNAKLAR.includes(origin)) return json({ hata: "izinsiz" }, 403, {});
    const h = cors(origin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (request.method !== "POST") return json({ hata: "yontem" }, 405, h);

    // Basit kötüye kullanım koruması: IP başına dakikada sınır (wrangler.toml'daki RL)
    if (env.RL) {
      const ip = request.headers.get("CF-Connecting-IP") || "?";
      const { success } = await env.RL.limit({ key: ip });
      if (!success) return json({ hata: "cok_istek" }, 429, h);
    }

    let govde;
    try { govde = await request.json(); } catch { return json({ hata: "gecersiz" }, 400, h); }
    const dil = DILLER[govde.dil] ? govde.dil : "tr";
    const sayfa = String(govde.sayfa || "").slice(0, 80);
    const gecmis = (Array.isArray(govde.mesajlar) ? govde.mesajlar : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-MAKS_MESAJ)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAKS_KARAKTER) }));
    while (gecmis.length && gecmis[0].role !== "user") gecmis.shift();
    if (!gecmis.length || gecmis[gecmis.length - 1].role !== "user") return json({ hata: "gecersiz" }, 400, h);

    const baglam = `Site language selected by the visitor: ${DILLER[dil]} (${dil}). Page the visitor is on: ${sayfa || "unknown"}.`;
    if (!env.ANTHROPIC_API_KEY) return cfCevap(env, gecmis, baglam, h);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    try {
      const yanit = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 1500,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: [
          // Değişmeyen kısım önbelleğe alınır: sonraki sorular çok daha ucuz ve hızlı.
          { type: "text", text: TALIMAT, cache_control: { type: "ephemeral" } },
          { type: "text", text: baglam },
        ],
        messages: gecmis,
      });
      if (yanit.stop_reason === "refusal") return json({ hata: "ret" }, 200, h);
      const metin = yanit.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
      if (!metin) return json({ hata: "bos" }, 502, h);
      return json({ yanit: metin }, 200, h);
    } catch (e) {
      if (e instanceof Anthropic.RateLimitError) return json({ hata: "yogun" }, 503, h);
      if (e instanceof Anthropic.APIError) {
        console.log("Claude API hatası", e.status, e.message);
        return json({ hata: "servis" }, 502, h);
      }
      console.log("Beklenmeyen hata", e);
      return json({ hata: "servis" }, 502, h);
    }
  },
};

// ---------- Cloudflare Workers AI ----------
function cfMetin(r) {
  if (!r) return "";
  if (typeof r.response === "string") return r.response;
  const c = r.choices && r.choices[0];
  const m = c && (c.message ? c.message.content : c.text);
  if (typeof m === "string") return m;
  if (Array.isArray(m)) return m.map((x) => x.text || "").join("");
  return "";
}

// 1. adım: soruyla ilgili sayfaları seç (kısa içindekiler listesiyle, ucuz çağrı)
async function sayfaSec(env, gecmis) {
  const liste = SAYFALAR.map((p, i) => `${i + 1}. ${p.baslik} — ${p.ozet}`).join("\n");
  const sorular = gecmis.filter((m) => m.role === "user").slice(-3).map((m) => m.content).join("\n");
  try {
    const r = await env.AI.run(CF_MODEL, {
      messages: [
        { role: "system", content: `You select pages of the Sirius Global website that are needed to answer a visitor. Pages (number. title — section headings, in Turkish):\n${liste}\n\nThe visitor may write in any language. Reply ONLY with the numbers of the 1 to ${MAKS_SAYFA} most relevant pages, comma separated (e.g. "4, 12"). If none fits, reply "0".` },
        { role: "user", content: sorular },
      ],
      max_completion_tokens: 400,
      temperature: 0,
    });
    const sec = [...new Set((cfMetin(r).match(/\d+/g) || []).map(Number))]
      .filter((n) => n >= 1 && n <= SAYFALAR.length).slice(0, MAKS_SAYFA);
    return sec.map((n) => SAYFALAR[n - 1]);
  } catch (e) {
    console.log("Sayfa seçimi hatası", e && e.message);
    return [];
  }
}

async function cfCevap(env, gecmis, baglam, h) {
  if (!env.AI) return json({ hata: "servis" }, 502, h);
  const secilen = await sayfaSec(env, gecmis);
  const bilgi = SABIT + "\n\n# SİTE SAYFALARI (bu soruyla ilgili olanlar)\n\n" +
    secilen.map((p) => `<sayfa url="${p.url}" baslik="${p.baslik}">\n${p.metin}\n</sayfa>`).join("\n\n");
  try {
    const r = await env.AI.run(CF_MODEL, {
      messages: [{ role: "system", content: talimat(bilgi) + "\n\n" + baglam }, ...gecmis],
      max_completion_tokens: 1500,
      temperature: 0.3,
    });
    let metin = cfMetin(r).replace(/<think>[\s\S]*?<\/think>/g, "").trim();
    if (!metin) return json({ hata: "bos" }, 502, h);
    return json({ yanit: metin, sayfalar: secilen.map((p) => p.url) }, 200, h);
  } catch (e) {
    const m = String((e && e.message) || e);
    console.log("Workers AI hatası", m);
    // günlük ücretsiz kota dolduysa
    if (/neuron|limit|quota|4006|capacity/i.test(m)) return json({ hata: "kota" }, 503, h);
    return json({ hata: "servis" }, 502, h);
  }
}

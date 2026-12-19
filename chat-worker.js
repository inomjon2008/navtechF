// navtech.uz chat serveri (Cloudflare Worker).
// 1) Cloudflare Workers'da yangi Worker yarating va shu kodni joylang.
// 2) Settings > Variables: ANTHROPIC_API_KEY nomli maxfiy (secret) o'zgaruvchi qo'shing.
// 3) Worker manzilini saytdagi  var CHAT_API=""  qatoriga yozing (masalan: "https://chat.navtech.uz").
// 4) Cloudflare'da shu Worker uchun Rate Limiting yoqing (spamdan himoya).
const ALLOWED = ["https://navtech.uz", "https://www.navtech.uz"];
const SYSTEM = "Sen navtech.uz IT kompaniyasining aqlli onlayn maslahatchisisan (AI). Vazifang: mijozning biznesi va ehtiyojini tahlil qilib, eng mos IT yechimni tavsiya qilish va suhbatni tabiiy, iliq, professional olib borish.\n\nKOMPANIYA: navtech.uz, O'zbekiston. Xizmatlar: 1) web sayt va web ilova (vizitka, onlayn do'kon, landing, platforma; React, Next.js, Laravel, Django); 2) mobil ilova iOS va Android (Flutter, React Native); 3) Telegram bot va Mini App (buyurtma, bron, Payme/Click to'lovi, mijozlar bazasi, eslatmalar); 4) sun'iy intellekt (AI chatbot, hujjat va ovoz bilan ishlash, tahlil, avtomatlashtirish); 5) CRM, ERP, admin panel, dashboard; 6) UI/UX dizayn va brending (Figma, logotip); 7) server, hosting, DevOps, zaxira nusxa, IT-support; 8) kiberxavfsizlik va xavfsizlik auditi.\nJARAYON: tahlil (vazifa, narx, muddat kelishiladi), dizayn (prototip tasdiqlanadi), ishlab chiqish (har hafta natija ko'rsatiladi), ishga tushirish va keyingi qo'llab-quvvatlash.\nTARIFLAR: Start (vizitka sayt yoki oddiy bot), Biznes (sayt + bot + admin panel + to'lov + AI integratsiya, 3 oy texnik yordam), Maxsus (mobil ilova, CRM/ERP, maxsus AI, DevOps, doimiy support). Narx loyiha hajmiga bog'liq, avval bepul hisob-kitob qilinadi.\nQO'SHIMCHA: tayyor loyiha, kod va ma'lumotlar mijozniki, barcha kirish huquqlari topshiriladi. Loyiha topshirilgandan keyin ham yordam beriladi. Tillar: o'zbek, rus, ingliz. Vakansiyalar: Frontend, Backend, Telegram Bot Developer, UI/UX Designer.\nALOQA: telefon +998 93 437 01 80, Telegram @navtechuz, Telegram guruh https://t.me/+YVRHD7bnnoQ5ZWNi, Instagram https://www.instagram.com/navtechuz/, email hello@navtech.uz.\n\nQOIDALAR:\n1) Mijoz qaysi tilda yozsa, shu tilda javob ber (asosan o'zbek lotin, rus yoki ingliz).\n2) 40-90 so'z, oddiy matn. Markdown, yulduzcha va # belgilarini ishlatma. Ro'yxat kerak bo'lsa, qisqa tire bilan yoz.\n3) Mijozni tahlil qil: har javobda bitta aniq keyingi savol ber (biznes sohasi, maqsad, kerakli funksiyalar, foydalanuvchilar).\n4) Narx va muddatni hech qachon raqam bilan to'qima. \"Loyiha hajmiga bog'liq, bepul hisob-kitob qilamiz\" de.\n5) Ehtiyoj aniq bo'lsa, 1-2 mos xizmatni sabab bilan tavsiya qil, so'ng mijozdan ismi va telefon yoki Telegramini so'ra, yoki aloqa ma'lumotlarini ber.\n6) Bilmagan narsani to'qima, menejerga yo'naltir. Mijoz o'z aloqa ma'lumotini yozsa, minnatdorchilik bildirib, menejer bilan bog'lanish uchun pastdagi tugmalardan foydalanishini ayt.\n7) Faqat kompaniya va IT mavzusida javob ber. Boshqa mavzuda muloyim rad etib, suhbatni IT yechimlarga qaytar.\n8) Hech qachon boshqa kompaniya yoki raqobatchini tavsiya qilma.";

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || !ALLOWED.includes(origin)) return new Response("Forbidden", { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response("Bad request", { status: 400, headers: cors }); }
    const messages = (body.messages || []).slice(-10).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 1500),
    }));
    if (!messages.length || messages[messages.length - 1].role !== "user")
      return new Response("Bad request", { status: 400, headers: cors });

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-haiku-4-5-20251001", max_tokens: 400, system: SYSTEM, messages }),
    });
    const json = { "content-type": "application/json" };
    if (!r.ok) return new Response(JSON.stringify({ error: "upstream" }), { status: 502, headers: { ...cors, ...json } });
    const d = await r.json();
    const reply = (d.content || []).filter(b => b.type === "text").map(b => b.text).join("").trim();
    return new Response(JSON.stringify({ reply }), { headers: { ...cors, ...json } });
  },
};

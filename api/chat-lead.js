/* global process */
/**
 * Records a conversation in the tawk.to live chat widget as a lead in the LeadHub
 * dashboard (sent by src/components/TawkChat.jsx). One lead per chat: each send
 * carries the whole conversation so far, and the dashboard updates that chat's lead
 * (matched by chat_id). Name, email and phone come from the chat's forms, or are
 * picked out of what the visitor typed. Also stored: the page and where the visitor
 * came from (UTM tags, Google Ads click, referrer, landing page).
 */

const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "referrer", "landing_page"];
const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|facebookexternalhit/i;
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /(?:\+|00)?\d[\d\s().-]{6,}\d/;

function str(v, max) {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : "";
}

// Only accept chats from our own pages (keeps random sites/scripts from filling the dashboard).
function fromOurSite(req) {
  const from = req.headers.get("origin") || req.headers.get("referer") || "";
  try {
    const host = new URL(from).hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "openyardstorage.com" || host.endsWith(".openyardstorage.com") || host.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

const digits = (s) => s.replace(/\D/g, "").length;

export async function POST(req) {
  try {
    if (!fromOurSite(req) || BOT.test(req.headers.get("user-agent") || "")) {
      return Response.json({ success: false }, { status: 403 });
    }
    const url = process.env.LEADHUB_URL;
    if (!url) return Response.json({ success: false, error: "LEADHUB_URL not set" }, { status: 503 });

    let body = {};
    try {
      body = JSON.parse((await req.text()) || "{}");
    } catch {
      body = {};
    }

    const chatId = str(body.chat_id, 64);
    if (!/^[a-z0-9-]{8,64}$/i.test(chatId)) return Response.json({ success: false, error: "chat_id missing" }, { status: 400 });

    const page = str(body.page, 500) || "(unknown page)";
    const source = {};
    for (const k of SOURCE_KEYS) {
      const v = str(body[k], 500);
      if (v) source[k] = v;
    }

    // The conversation: [{ from: "visitor" | "support", text }], oldest first.
    const lines = (Array.isArray(body.transcript) ? body.transcript : [])
      .slice(-80)
      .map((l) => ({ from: l?.from === "visitor" ? "visitor" : "support", text: str(l?.text, 1000) }))
      .filter((l) => l.text);

    // Answers from the chat's pre-chat or offline form: [{ label, answer }].
    const answers = (Array.isArray(body.answers) ? body.answers : [])
      .slice(0, 20)
      .map((a) => ({ label: str(a?.label, 100), answer: str(a?.answer, 1000) }))
      .filter((a) => a.label && a.answer);

    const visitorText = lines.filter((l) => l.from === "visitor").map((l) => l.text);
    if (!visitorText.length && !answers.length && !str(body.name, 100)) {
      return Response.json({ success: false, error: "Nothing from the visitor yet" }, { status: 400 });
    }

    let name = str(body.name, 100);
    let email = "";
    let phone = "";
    const notes = [];
    for (const { label, answer } of answers) {
      const l = label.toLowerCase();
      if (!email && /e-?mail/.test(l) && EMAIL.test(answer)) email = answer.match(EMAIL)[0].toLowerCase();
      else if (!phone && /phone|mobile|whats\s?app|contact/.test(l)) phone = answer.slice(0, 30);
      else if (!name && /name/.test(l)) name = answer.slice(0, 100);
      else notes.push(`${label}: ${answer}`);
    }
    // Details the visitor typed into the chat (e.g. when the chatbot asks for them).
    for (const t of visitorText) {
      if (!email && EMAIL.test(t)) email = t.match(EMAIL)[0].toLowerCase();
      const p = !phone && t.replace(EMAIL, "").match(PHONE);
      // 9–15 digits: a phone number, not a date such as 20-12-2026.
      if (p && digits(p[0]) >= 9 && digits(p[0]) <= 15) phone = p[0].trim();
    }

    const transcript = lines.map((l) => `${l.from === "visitor" ? "Visitor" : "Support"}: ${l.text}`).join("\n");
    const message = [`Live chat on ${page}.`, notes.join("\n"), transcript].filter(Boolean).join("\n\n");

    const lead = {
      chat_id: chatId,
      // The dashboard recognises live chat leads by this subject.
      subject: "Live chat",
      name: name || email || "Live chat visitor",
      ...(email && { email }),
      ...(phone && { phone }),
      message,
      "Page URL": page,
      ...source,
    };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`LeadHub responded ${res.status}`);
    return Response.json({ success: true });
  } catch (error) {
    console.log("CHAT LEAD ERROR:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

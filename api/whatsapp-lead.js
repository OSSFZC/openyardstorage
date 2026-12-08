/* global process */
/**
 * Records a WhatsApp enquiry from the floating WhatsApp button as a lead in the
 * LeadHub dashboard: the details from its short form (name, company, service,
 * emirate, phone), or just the tap when the visitor skips the form. Also stored:
 * the page and where they came from (UTM tags, Google Ads click, referrer, landing
 * page). The dashboard webhook key (LEADHUB_URL) stays on the server.
 */

const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "referrer", "landing_page"];
const WHATSAPP_NUMBER_DISPLAY = "+971 50 932 2335";
const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|facebookexternalhit/i;

function str(v, max) {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : "";
}

// Only accept taps from our own pages (keeps random sites/scripts from filling the dashboard).
function fromOurSite(req) {
  const from = req.headers.get("origin") || req.headers.get("referer") || "";
  try {
    const host = new URL(from).hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "openyardstorage.com" || host.endsWith(".openyardstorage.com") || host.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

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

    const page = str(body.page, 500) || "(unknown page)";
    const source = {};
    for (const k of SOURCE_KEYS) {
      const v = str(body[k], 500);
      if (v) source[k] = v;
    }

    // Details from the WhatsApp enquiry form (all empty when the visitor chose "Skip and just chat").
    const name = str(body.name, 100);
    const company = str(body.company, 120);
    const service = str(body.service, 120);
    const emirate = str(body.emirate, 40);
    const phone = str(body.phone, 30);
    const filledForm = Boolean(name || service || emirate);

    const message = filledForm
      ? [
          `WhatsApp enquiry from ${page}.`,
          service && `Service needed: ${service}`,
          emirate && `Emirate: ${emirate}`,
          `The conversation continues in WhatsApp on ${WHATSAPP_NUMBER_DISPLAY}.`,
        ].filter(Boolean).join("\n")
      : `Visitor tapped the WhatsApp button on ${page} without filling in the form. The conversation continues in WhatsApp on ${WHATSAPP_NUMBER_DISPLAY}.`;

    const lead = {
      // The dashboard recognises WhatsApp leads by this subject.
      subject: "WhatsApp chat",
      name: name || "WhatsApp chat",
      ...(company && { company }),
      ...(phone && { phone }),
      ...(service && { "Service needed": service }),
      ...(emirate && { Emirate: emirate }),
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
    console.log("WHATSAPP LEAD ERROR:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

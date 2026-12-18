import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { getAttribution } from "../lib/attribution";
import services from "../data/servicesList";

// 050 932 2335 in international format (UAE +971, without the leading 0).
const WHATSAPP_NUMBER = "971509322335";

const EMIRATES = ["Sharjah", "Dubai", "Abu Dhabi", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah", "Outside UAE"];
const SERVICES = [...services.map((s) => s.name), "Other"];

const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// Saves the enquiry (or a bare tap) as a lead in the lead dashboard (api/whatsapp-lead.js).
// sendBeacon keeps going after the browser switches to WhatsApp; it never blocks the visitor.
function recordWhatsAppLead(details = {}) {
  try {
    const page = window.location.pathname + window.location.search;
    const body = JSON.stringify({ page, ...details, ...getAttribution() });
    const blob = new Blob([body], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/whatsapp-lead", blob)) {
      fetch("/api/whatsapp-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  } catch {
    /* never stop the visitor reaching WhatsApp */
  }
}

const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-[#25D366]";

// Floating WhatsApp button on every page. On mobile it sits bottom-left, opposite the
// tawk.to bubble. On desktop it sits bottom-right, centred above the tawk.to chat bubble
// (tawk sits 20px from the bottom and right; positions measured from the live widget),
// higher, above tawk's "We Are Here!" greeting graphic
// (which reaches 125px from the bottom), so the greeting text stays readable. z-index is the browser maximum: tawk's container sits at 2000000000 and
// its invisible "We Are Here!" greeting frame would otherwise cover this button and
// swallow clicks. It opens a short enquiry form;
// sending it stores the lead in the dashboard and opens WhatsApp with the details typed.
export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", service: "", emirate: "", phone: "" });
  const firstField = useRef(null);
  const button = useRef(null);

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    firstField.current?.focus();
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    // The tawk.to chat widget and its greeting pop-up sit on top of everything; hide it
    // while this form is open so it can't cover the fields.
    const tawk = window.Tawk_API;
    try { tawk?.hideWidget?.(); } catch { /* widget not ready */ }
    return () => {
      window.removeEventListener("keydown", onKey);
      try { tawk?.showWidget?.(); } catch { /* widget not ready */ }
    };
  }, [open]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    const text = [
      "Hi OSS FZC, I'd like a quote.",
      `Name: ${f.name}`,
      f.company && `Company: ${f.company}`,
      f.service && `Service needed: ${f.service}`,
      f.emirate && `Emirate: ${f.emirate}`,
      f.phone && `Phone: ${f.phone}`,
    ]
      .filter(Boolean)
      .join("\n");

    recordWhatsAppLead(f);
    // Opened straight from the click, so browsers don't treat it as a pop-up.
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setOpen(false);
    setForm({ name: "", company: "", service: "", emirate: "", phone: "" });
  }

  function skip() {
    recordWhatsAppLead();
    setOpen(false);
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Chat with OSS on WhatsApp"
        aria-haspopup="dialog"
        title="Chat with us on WhatsApp"
        className="fixed bottom-5 left-5 md:left-auto md:bottom-[137px] md:right-[24px] z-[2147483646] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5b]"
      >
        <FaWhatsapp size={30} />
      </button>

      {open && (
        <div className="fixed inset-0 z-[2147483647] flex items-end justify-start md:justify-end p-4 sm:p-5" role="presentation">
          <div className="absolute inset-0 bg-black/40" onClick={close} />
          <form
            onSubmit={submit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-form-title"
            className="relative w-full max-w-sm max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 bg-[#075E54] px-5 py-4 text-white">
              <FaWhatsapp size={28} aria-hidden="true" />
              <div className="flex-1">
                <h2 id="wa-form-title" className="text-lg font-semibold leading-tight">Chat with OSS on WhatsApp</h2>
                <p className="text-sm text-white/80">Tell us a little, and we&apos;ll reply on WhatsApp.</p>
              </div>
              <button type="button" onClick={close} aria-label="Close" className="rounded-full p-1 hover:bg-white/10">
                <FiX size={22} />
              </button>
            </div>

            <div className="space-y-3 px-5 py-4">
              <label className="block text-sm font-medium text-gray-700">
                Name <span className="text-red-600">*</span>
                <input ref={firstField} required maxLength={100} autoComplete="name" value={form.name} onChange={set("name")} className={inputClass + " mt-1"} />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Company
                <input maxLength={120} autoComplete="organization" value={form.company} onChange={set("company")} className={inputClass + " mt-1"} />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Service needed <span className="text-red-600">*</span>
                <select required value={form.service} onChange={set("service")} className={inputClass + " mt-1 bg-white"}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Emirate <span className="text-red-600">*</span>
                <select required value={form.emirate} onChange={set("emirate")} className={inputClass + " mt-1 bg-white"}>
                  <option value="">Select an emirate</option>
                  {EMIRATES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Phone <span className="font-normal text-gray-600">(optional)</span>
                <input type="tel" maxLength={30} autoComplete="tel" placeholder="+971 50 000 0000" value={form.phone} onChange={set("phone")} className={inputClass + " mt-1"} />
              </label>

              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 font-semibold text-white hover:bg-[#1ebe5b]">
                <FaWhatsapp size={20} aria-hidden="true" /> Continue to WhatsApp
              </button>
              <a
                href={waLink("")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={skip}
                className="block text-center text-sm text-gray-600 underline hover:text-gray-900"
              >
                Skip and just chat
              </a>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

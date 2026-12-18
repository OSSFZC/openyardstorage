import { useEffect } from "react";
import { getAttribution } from "../lib/attribution";

// tawk.to live chat. Paste the two IDs from tawk.to → Administration → Chat Widget →
// Widget Code: the script contains https://embed.tawk.to/PROPERTY_ID/WIDGET_ID
// (these IDs are public; they appear in every visitor's browser anyway).
const PROPERTY_ID = "6b0ebd9380ed853cfb2b8c0d";
const WIDGET_ID = "1k8op9320";

// Each chat becomes a lead in the lead dashboard (api/chat-lead.js) once the visitor
// writes something or fills in the chat's form. The conversation so far is sent a few
// seconds after the latest message, when the chat ends and when the visitor leaves the
// page; the dashboard keeps one lead per chat and updates it. The chat is kept in
// sessionStorage so it carries over when the visitor opens another page.
const STORE = "oss_live_chat";
const SEND_AFTER_MS = 15000;
const MAX_LINES = 80;

const text = (m) => (typeof m === "string" ? m : m?.message || m?.text || "").trim().slice(0, 1000);
const newId = () => crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;

function chatLeads() {
  let chat;
  try {
    chat = JSON.parse(sessionStorage.getItem(STORE) || "null");
  } catch {
    chat = null;
  }
  let timer;

  const current = () => (chat ||= { id: newId(), lines: [], answers: [], name: "", version: 0, sent: 0 });
  const store = () => {
    try {
      if (chat) sessionStorage.setItem(STORE, JSON.stringify(chat));
      else sessionStorage.removeItem(STORE);
    } catch {
      /* storage blocked: the chat is still sent from this page */
    }
  };
  const changed = (sendNow) => {
    chat.version += 1;
    store();
    clearTimeout(timer);
    if (sendNow) send();
    else timer = setTimeout(send, SEND_AFTER_MS);
  };

  function send(leaving) {
    clearTimeout(timer);
    if (!chat || chat.sent === chat.version) return;
    const fromVisitor = chat.lines.some((l) => l.from === "visitor") || chat.answers.length || chat.name;
    if (!fromVisitor) return;
    try {
      const body = JSON.stringify({
        chat_id: chat.id,
        page: window.location.pathname + window.location.search,
        name: chat.name,
        answers: chat.answers,
        transcript: chat.lines,
        ...getAttribution(),
      });
      const beacon = leaving && navigator.sendBeacon?.("/api/chat-lead", new Blob([body], { type: "application/json" }));
      if (!beacon) {
        fetch("/api/chat-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
      }
      chat.sent = chat.version;
      store();
    } catch {
      /* never interfere with the chat itself */
    }
  }

  const addLine = (from, message) => {
    const t = text(message);
    if (!t) return;
    const c = current();
    c.lines = [...c.lines, { from, text: t }].slice(-MAX_LINES);
    changed();
  };
  const addAnswers = (list, sendNow) => {
    const c = current();
    for (const q of list || []) {
      const label = String(q?.label ?? "").trim().slice(0, 100);
      const answer = String(q?.answer ?? "").trim().slice(0, 1000);
      if (label && answer) c.answers.push({ label, answer });
    }
    c.answers = c.answers.slice(-20);
    changed(sendNow);
  };

  const leave = () => send(true);
  window.addEventListener("pagehide", leave);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && leave());

  return {
    onChatMessageVisitor: (m) => addLine("visitor", m),
    onChatMessageAgent: (m) => addLine("support", m),
    onPrechatSubmit: (data) => addAnswers(Array.isArray(data) ? data : data?.questions),
    onOfflineSubmit: (data) => {
      if (data?.name) current().name = String(data.name).slice(0, 100);
      addAnswers(
        [
          { label: "Email", answer: data?.email },
          { label: "Message", answer: data?.message },
          ...(Array.isArray(data?.questions) ? data.questions : []),
        ],
        true
      );
    },
    onVisitorNameChanged: (name) => {
      const n = text(name);
      if (!n) return;
      current().name = n.slice(0, 100);
      changed();
    },
    onChatEnded: () => {
      send();
      chat = null;
      store();
    },
  };
}

export default function TawkChat() {
  useEffect(() => {
    if (!PROPERTY_ID || !WIDGET_ID || window.Tawk_API) return;

    // The chat widget is heavy, so it loads only after the page itself: on the
    // visitor's first scroll/tap/keypress, or 4 seconds after the page has loaded.
    const events = ["scroll", "pointerdown", "keydown", "touchstart"];
    let timer;

    function load() {
      if (window.Tawk_API) return;
      cleanup();
      window.Tawk_API = chatLeads();
      window.Tawk_LoadStart = new Date();

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}`;
      script.charset = "UTF-8";
      script.setAttribute("crossorigin", "*");
      document.body.appendChild(script);
    }

    function startTimer() {
      timer = setTimeout(load, 4000);
    }

    function cleanup() {
      clearTimeout(timer);
      window.removeEventListener("load", startTimer);
      events.forEach((e) => window.removeEventListener(e, load));
    }

    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    if (document.readyState === "complete") startTimer();
    else window.addEventListener("load", startTimer, { once: true });

    return cleanup;
  }, []);

  return null;
}

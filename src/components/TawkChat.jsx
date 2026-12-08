import { useEffect } from "react";

// tawk.to live chat. Paste the two IDs from tawk.to → Administration → Chat Widget →
// Widget Code: the script contains https://embed.tawk.to/PROPERTY_ID/WIDGET_ID
// (these IDs are public; they appear in every visitor's browser anyway).
const PROPERTY_ID = "6b0ebd9380ed853cfb2b8c0d";
const WIDGET_ID = "1k8op9320";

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
      window.Tawk_API = {};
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

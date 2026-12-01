import { useEffect } from "react";

// tawk.to live chat. Paste the two IDs from tawk.to → Administration → Chat Widget →
// Widget Code: the script contains https://embed.tawk.to/PROPERTY_ID/WIDGET_ID
// (these IDs are public; they appear in every visitor's browser anyway).
// While PROPERTY_ID is empty the chat simply doesn't load.
const PROPERTY_ID = "";
const WIDGET_ID = "";

export default function TawkChat() {
  useEffect(() => {
    if (!PROPERTY_ID || !WIDGET_ID || window.Tawk_API) return;

    window.Tawk_API = {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.body.appendChild(script);
  }, []);

  return null;
}

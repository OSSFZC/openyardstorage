// Build-time renderer: turns one route into HTML so search engines get the page text
// and headings without running JavaScript. Used by scripts/prerender.js; the browser
// then hydrates this HTML (src/main.jsx).
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "./App";

export async function render(url) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <AppContent />
    </StaticRouter>,
  );
  const reader = prelude.getReader();
  const decoder = new TextDecoder();
  let html = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    html += decoder.decode(value, { stream: true });
  }
  return html + decoder.decode();
}

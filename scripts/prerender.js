import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { faqSchemas } from "./faqSchemas.js";
import { breadcrumbSchemas } from "./breadcrumbSchemas.js";
import { localBusinessSchemas } from "./localBusinessSchema.js";
import { sheetSchemas } from "./sheetSchemas.js";
import { canonicalFor, canonicalRoutes } from "../src/data/canonicalRoutes.js";
import { pageMeta as fixedPageMeta } from "../src/data/pageMeta.js";
import { localPosts } from "../src/data/localPosts.js";

// Blog posts kept in the code (src/data/localPosts.js) get their own title and
// description in the initial HTML, like the pages in pageMeta.js. pageMeta.js (the SEO
// sheet) comes last so its text wins, the same as in useMeta.
const pageMeta = {
  ...Object.fromEntries(
    localPosts.map((post) => [
      `/blogs/${post.slug.current}`,
      { title: post.title, description: post.description },
    ]),
  ),
  ...fixedPageMeta,
};

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const distDirectory = path.resolve(projectRoot, "../dist");
const templatePath = path.join(distDirectory, "index.html");
// The stylesheet is small (about 7 KB gzipped), so it is put straight into each
// page's <head>: the page can paint without waiting for a render-blocking CSS request.
const template = await inlineStylesheets(await fs.readFile(templatePath, "utf8"));
async function inlineStylesheets(html) {
  const links = [...html.matchAll(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g)];
  for (const [tag, href] of links) {
    const css = await fs.readFile(path.join(distDirectory, href), "utf8");
    html = html.replace(tag, () => `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`);
  }
  return html;
}

// Page content in the raw HTML: each route is rendered by the server build
// (dist-ssr/entry-server.js, from src/entry-server.jsx) and placed inside
// <div id="root">, so search engines see the text and H1 without running JavaScript.
const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT)) throw new Error(`${ROOT} not found in dist/index.html`);
const { render } = await import(
  pathToFileURL(path.resolve(projectRoot, "../dist-ssr/entry-server.js")).href
);
let renderFailures = 0;
async function withContent(html, route) {
  try {
    return html.replace(ROOT, `<div id="root">${await render(route)}</div>`);
  } catch (error) {
    // Keep the build going; this page then renders in the browser as before.
    renderFailures++;
    console.warn(`Content not prerendered for ${route}: ${error.message}`);
    return html;
  }
}

const schemaSources = [localBusinessSchemas, breadcrumbSchemas, faqSchemas, sheetSchemas];

function schemaScript(schema) {
  const json = JSON.stringify(schema).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

function canonicalTag(route) {
  const href = canonicalFor(route);
  return href ? `<link rel="canonical" href="${href}" />` : "";
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Page-specific <title> and meta description (src/data/pageMeta.js), so they are in
// the initial HTML instead of only appearing after JavaScript runs.
function withPageMeta(html, route) {
  const meta = pageMeta[route];
  if (!meta) return html;
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      "</head>",
      `<meta name="description" content="${escapeHtml(meta.description)}" /></head>`,
    );
}

function htmlForRoute(route) {
  const scripts = schemaSources
    .map((source) => source[route])
    .filter(Boolean)
    .map(schemaScript)
    .join("");

  return withPageMeta(template, route).replace(
    "</head>",
    `${canonicalTag(route)}${scripts}</head>`,
  );
}

// Blog posts live in Sanity; fetch their slugs so every post gets a canonical in its
// initial HTML. If Sanity can't be reached the build still succeeds (the page then
// gets its canonical from useMeta once it loads).
async function blogRoutes() {
  const query = encodeURIComponent('*[_type == "post" && defined(slug.current)].slug.current');
  try {
    const res = await fetch(
      `https://wlhljrl6.apicdn.sanity.io/v2023-01-01/data/query/production?query=${query}`,
      { signal: AbortSignal.timeout(10000) },
    );
    const { result } = await res.json();
    return (result || []).map((slug) => `/blogs/${slug}`);
  } catch (error) {
    console.warn(`Blog canonicals skipped (Sanity unreachable: ${error.message}).`);
    return [];
  }
}

// Schema-free shell for every route without its own prerendered page
// (vercel.json rewrites unmatched routes here instead of to the home page).
await fs.writeFile(path.join(distDirectory, "app-shell.html"), template, "utf8");

// Every address the site doesn't have gets HTTP 404 with this page (Vercel serves
// dist/404.html when nothing else matches). The React app shows the Not Found page.
await fs.writeFile(
  path.join(distDirectory, "404.html"),
  await withContent(
    template
      .replace(/<title>[\s\S]*?<\/title>/, "<title>Page Not Found | OSS FZC</title>")
      .replace("</head>", '<meta name="robots" content="noindex" /></head>'),
    "/page-not-found",
  ),
  "utf8",
);

// Real pages that are not in the SEO lists above (no canonical / own meta), but must
// still be served now that unknown addresses return 404.
const otherAppRoutes = [
  "/thank-you",
  "/services/storage-warehouse-for-rent",
  "/locations/storage-facility-in-abu-dhabi",
];

const routes = new Set([
  ...otherAppRoutes,
  ...schemaSources.flatMap((source) => Object.keys(source)),
  ...canonicalRoutes,
  ...Object.keys(pageMeta),
  ...(await blogRoutes()),
]);

for (const route of routes) {
  const routeDirectory =
    route === "/"
      ? distDirectory
      : path.join(distDirectory, route.replace(/^\/+|\/+$/g, ""));

  await fs.mkdir(routeDirectory, { recursive: true });

  await fs.writeFile(
    path.join(routeDirectory, "index.html"),
    await withContent(htmlForRoute(route), route),
    "utf8",
  );
}

console.log(`Prerendered schema, canonical tags and page content for ${routes.size} route(s).`);
if (renderFailures) console.warn(`Page content could not be prerendered for ${renderFailures} route(s); see above.`);

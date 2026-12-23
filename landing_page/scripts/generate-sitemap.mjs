/* ─────────────────────────────────────────────────────────────────────────────
   Generates public/sitemap.xml from the content registry.

   The registry (src/pages/marketing/content/index.js) is the single source of
   truth for public routes, so the sitemap cannot drift from the real site.
   Redirect aliases, section indexes and the authenticated hand-off routes are
   never listed: ROUTES contains canonical page paths only.

   Runs automatically on `npm run build` via the `prebuild` script.
   ───────────────────────────────────────────────────────────────────────────── */

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { ROUTES } from "../src/pages/marketing/content/index.js";

const SITE_URL = (process.env.VITE_SITE_URL || "https://wa.madhuratech.in").replace(/\/+$/, "");

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(__dirname, "../public/sitemap.xml");

const paths = ["/", ...ROUTES.filter((path) => path !== "/")];
const unique = [...new Set(paths)];

const entries = unique
  .map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`)
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

writeFileSync(OUT_FILE, xml, "utf8");
console.log(`[sitemap] wrote ${unique.length} URLs to public/sitemap.xml`);

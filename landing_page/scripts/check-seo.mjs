/* ─────────────────────────────────────────────────────────────────────────────
   SEO acceptance check for the built site (run after `npm run build`).

   Verifies that the prerendered output actually ships what search engines and
   AI crawlers need: discovery files, a sitemap whose URLs all resolve to real
   prerendered HTML, and per-page title/description/canonical/H1/JSON-LD.

   Usage: npm run check:seo
   ───────────────────────────────────────────────────────────────────────────── */

import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE_URL = (process.env.VITE_SITE_URL || "https://wa.madhuratech.in").replace(/\/+$/, "");

const failures = [];
const checks = [];

const check = (name, condition, detail = "") => {
  checks.push({ name, ok: Boolean(condition), detail });
  if (!condition) failures.push(`${name}${detail ? ` - ${detail}` : ""}`);
};

if (!existsSync(join(DIST, "index.html"))) {
  console.error("dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const read = (relative) => readFileSync(join(DIST, relative), "utf8");

/* 1. Discovery files ------------------------------------------------------- */
for (const file of ["robots.txt", "sitemap.xml", "llms.txt", "og-cover.png"]) {
  check(`discovery file ${file}`, existsSync(join(DIST, file)));
}

const robots = existsSync(join(DIST, "robots.txt")) ? read("robots.txt") : "";
check("robots.txt points at the sitemap", robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));

/* 2. Sitemap --------------------------------------------------------------- */
const sitemap = existsSync(join(DIST, "sitemap.xml")) ? read("sitemap.xml") : "";
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
check("sitemap has 80+ URLs", locs.length >= 80, `found ${locs.length}`);
check("sitemap URLs use the canonical origin", locs.every((loc) => loc.startsWith(SITE_URL)), "one or more URLs use another origin");
check("sitemap has no duplicates", new Set(locs).size === locs.length);

/* 3. Every sitemap URL resolves to a prerendered file ---------------------- */
const missing = locs.filter((loc) => {
  const route = loc.replace(SITE_URL, "").replace(/\/$/, "");
  return !existsSync(route ? join(DIST, route, "index.html") : join(DIST, "index.html"));
});
check("every sitemap URL is prerendered", missing.length === 0, missing.slice(0, 5).join(", "));

/* 4. Per-page head and structure ------------------------------------------ */
const pages = locs.map((loc) => {
  const route = loc.replace(SITE_URL, "").replace(/\/$/, "");
  return { loc, html: read(route ? `${route}/index.html` : "index.html") };
});

const problems = [];
for (const { loc, html } of pages) {
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const jsonLd = html.includes('type="application/ld+json"');
  const ogImage = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];

  if (!title) problems.push(`${loc}: no title`);
  if (!description) problems.push(`${loc}: no description`);
  if (canonical !== loc && canonical !== `${loc}/`) problems.push(`${loc}: canonical is ${canonical}`);
  if (h1s !== 1) problems.push(`${loc}: ${h1s} h1 elements`);
  if (!jsonLd) problems.push(`${loc}: no JSON-LD`);
  if (!ogImage?.startsWith("http")) problems.push(`${loc}: og:image missing or relative`);
}
check("every page has title, description, canonical, one H1, JSON-LD and og:image", problems.length === 0, problems.slice(0, 6).join(" | "));

/* 5. Homepage specifics ---------------------------------------------------- */
const home = read("index.html");
check("homepage title mentions WhatsApp", /<title>[^<]*WhatsApp/.test(home));
check("homepage has the site-wide JSON-LD graph", home.includes("SoftwareApplication") && home.includes("Organization"));
check("homepage H1 mentions WhatsApp", /<h1[^>]*>[\s\S]{0,300}?WhatsApp/.test(home));

/* Report ------------------------------------------------------------------- */
for (const { name, ok, detail } of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || !detail ? "" : `  (${detail})`}`);
}
console.log(`\n${checks.length - failures.length}/${checks.length} checks passed`);
process.exit(failures.length ? 1 : 0);

/* ─────────────────────────────────────────────────────────────────────────────
   Build-time prerender.

   The marketing site is a React SPA, so a crawler that does not execute
   JavaScript sees an empty shell. This script loads every public route in a
   real headless browser after `vite build`, captures the rendered HTML and
   writes it back to dist/<route>/index.html. Vercel serves those files from
   the filesystem before applying the SPA fallback rewrite, so each URL ships
   its own title, description, canonical, JSON-LD, headings and body text.

   The browser is a locally installed Edge/Chrome (puppeteer-core, no Chromium
   download). If no browser is available the script warns and leaves the plain
   SPA build in place instead of failing the build.
   ───────────────────────────────────────────────────────────────────────────── */

import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES } from "../src/pages/marketing/content/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "../dist");
const PORT = Number(process.env.PRERENDER_PORT || 4178);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function candidateBrowsers() {
  if (process.env.PRERENDER_BROWSER) return [process.env.PRERENDER_BROWSER];
  if (process.platform === "win32") {
    return [
      "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
      "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    ];
  }
  if (process.platform === "darwin") {
    return [
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
    ];
  }
  return ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"];
}

function startStaticServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const filePath = join(DIST, urlPath);
      const safePath = filePath.startsWith(DIST) ? filePath : DIST;

      let target = safePath;
      try {
        const data = await readFile(target);
        res.writeHead(200, { "Content-Type": MIME[extname(target)] || "application/octet-stream" });
        res.end(data);
        return;
      } catch {
        target = join(safePath, "index.html");
      }

      try {
        const data = await readFile(target);
        res.writeHead(200, { "Content-Type": MIME[".html"] });
        res.end(data);
        return;
      } catch {
        // SPA fallback
        const shell = await readFile(join(DIST, "index.html"));
        res.writeHead(200, { "Content-Type": MIME[".html"] });
        res.end(shell);
      }
    } catch (error) {
      res.writeHead(500);
      res.end(String(error));
    }
  });

  return new Promise((resolveServer) => server.listen(PORT, "127.0.0.1", () => resolveServer(server)));
}

async function main() {
  if (!existsSync(join(DIST, "index.html"))) {
    console.error("[prerender] dist/index.html not found - run `vite build` first.");
    process.exit(1);
  }

  let puppeteer;
  try {
    ({ default: puppeteer } = await import("puppeteer-core"));
  } catch {
    console.warn("[prerender] puppeteer-core is not installed - keeping the plain SPA build.");
    return;
  }

  const executablePath = candidateBrowsers().find((candidate) => existsSync(candidate));
  if (!executablePath) {
    console.warn("[prerender] no local Chrome/Edge found - keeping the plain SPA build.");
    console.warn("[prerender] set PRERENDER_BROWSER to a browser executable to enable prerendering.");
    return;
  }

  const routes = ["/", ...ROUTES.filter((path) => path !== "/")];
  const server = await startStaticServer();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-background-networking"],
  });

  const createContext = browser.createBrowserContext
    ? () => browser.createBrowserContext()
    : () => browser.createIncognitoBrowserContext();

  let done = 0;
  try {
    for (const route of routes) {
      const context = await createContext();
      const page = await context.newPage();
      try {
        await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
        await page.waitForFunction(() => {
          const root = document.getElementById("root");
          return root && root.children.length > 0;
        }, { timeout: 30000 });

        // Let post-mount effects settle without waiting on animations forever.
        await new Promise((r) => setTimeout(r, 350));

        const html = await page.content();
        const outFile = route === "/" ? join(DIST, "index.html") : join(DIST, route, "index.html");
        await mkdir(dirname(outFile), { recursive: true });
        await writeFile(outFile, html, "utf8");
        done += 1;
        process.stdout.write(`[prerender] ${route}\n`);
      } catch (error) {
        console.warn(`[prerender] skipped ${route}: ${error.message}`);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`[prerender] ${done}/${routes.length} routes rendered to static HTML.`);
}

main().catch((error) => {
  console.error("[prerender] failed:", error);
  process.exit(1);
});

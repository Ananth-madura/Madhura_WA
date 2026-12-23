# MADHURA — Standalone Landing Page & Marketing Website

This project is a dedicated, independent marketing and landing page application for **MADHURA WhatsApp CRM & Automation**.

## 🚀 Running Independently

```bash
cd landing_page
npm install
npm run dev
```

The standalone landing page will launch at `http://localhost:3002`.

## 📦 Project Architecture & Scripts

- `npm run dev`: Runs the local Vite development server on port **3002** (zero port conflicts with the main dashboard on 3000/3001 and backend API on 5001).
- `npm run build`: Bundles an optimized, production-ready static website in `landing_page/dist`.
- `npm run preview`: Previews the production build locally.

## 🌟 Included Capabilities

- **Figma Prototype Parity**: Exact match with the high-fidelity UI design, including 3D glossy icons and custom styling.
- **Deeply Interactive Real-App Simulation**:
  - Live Hero dual-pane workspace with Web Audio blips and `localStorage` persistence.
  - Section 3 Core Suite with 5 functional tabs: *Live Inbox*, *Contacts & Groups*, *Campaigns*, *Templates*, and *Analytics*.
  - Automation visual flowchart with simulated quick replies.
- **Enterprise 9-Column Architecture**:
  - **Product**: Shared Team Inbox, Contacts, Campaigns, Templates, Flow Builder, AI Chatbot, Automation Engine, Analytics, WhatsApp CRM, Multi-Branch Management.
  - **Solutions**: Enterprise, Small Business, Sales, Marketing, Customer Support, E-Commerce, Healthcare, Education, Real Estate, Agencies.
  - **Platform**: Features Overview, Integrations, WhatsApp Business API, Multi-Tenant, Roles, Pricing, Enterprise Solutions, Updates.
  - **Developers**: API Docs, API Reference, Webhooks, SDKs, Guides, Postman Collection, Sandbox, Changelog.
  - **Resources**: Documentation, Help Center, Getting Started, Blog, Tutorials, Videos, Case Studies, FAQs, Compare Solutions.
  - **Company**: About Us, Contact Us, Careers, Mission, Partners, Become a Partner, Stories, News.
  - **Support**: Contact Support, Tickets, Support Plans, System Status, Report Issue, Feature Requests, Book Demo, Onboarding.
  - **Trust & Security**: Trust Center, Security Overview, Data Protection, Hosting, Access Controls, Incident Response, Disclosure, Compliance.
  - **Legal**: Privacy Policy, Terms, Cookies, DPA, AUP, Refunds, SLA, Subprocessors, Data Deletion, Messaging Consent.
- **Pre-Footer Conversion**: "Ready to transform your WhatsApp customer engagement?" with instant demo booking and direct sales contact.
- **Operational Transparency**: Real-time SLA operational badge, TLS 1.3 encryption, and Meta Verified Provider credentials.

## 🔍 SEO, GEO & Static Discovery

The marketing site is prerendered at build time so crawlers that do not run
JavaScript (Google's AI surfaces, ChatGPT Search, Perplexity, Claude) still see
every page's title, description, canonical, JSON-LD, headings and body text.

- `npm run build` runs `scripts/generate-sitemap.mjs` (prebuild, from the content
  registry), then `vite build`, then `scripts/prerender.mjs` (headless Edge/Chrome
  via `puppeteer-core`, no Chromium download). Each route is written to
  `dist/<route>/index.html`.
- `npm run build:spa` skips prerendering. `npm run prerender` re-runs it against
  an existing `dist`. `npm run sitemap` regenerates `public/sitemap.xml`.
- Static discovery files live in `public/`: `robots.txt`, `sitemap.xml` (generated),
  `llms.txt`, `og-cover.png` (1200×630 share image).
- Canonical URLs always come from `VITE_SITE_URL` (default
  `https://wa.madhuratech.in`), never from `window.location`, so preview hosts
  cannot compete with production. Per-page title/description/OG/JSON-LD is
  handled by `src/pages/marketing/usePageMeta.js`; `index.html` carries the
  site-wide Organization, WebSite and SoftwareApplication schema.
- `npm run check:seo` validates the built output: discovery files, sitemap URLs
  (all must be prerendered), and per-page title/description/canonical/H1/JSON-LD.
- Set `PRERENDER_BROWSER` to a browser executable if Edge/Chrome is not in a
  standard location.

# Madhura Marketing Site: Design Contract

Reading this as: enterprise WhatsApp CRM marketing site for business buyers, in a Madhura navy/gold identity, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Identity

- What it is: WhatsApp CRM and automation for multi-branch businesses, on the official WhatsApp Business API.
- Character: calm, credible, enterprise. Navy carries authority, gold is the single accent, azure appears only inside product UI mockups and primary actions.
- Audience: operations, support, sales and marketing leads evaluating a CRM, often on a phone between meetings.

## Palette (existing tokens in `tailwind.config.js` and `index.css`)

- Navy core: `brand-deep #050E2F`, `brand-mid #111E43`, `brand-navy #202C52`
- Accent: `brand-gold #FCBD16`
- Product azure `#2563EB` (inside mockups and primary CTAs)
- Neutrals: the navy-tinted `slate` scale

Reason: the palette already ships across the product and workspace, so changing it would break brand continuity.

## Type

- Display: Outfit (headlines, tight tracking)
- Body: Poppins

Reason: the pair is already loaded and used site-wide; it reads modern without being the default Inter.

## Dials

**ENERGY 2, RHYTHM 3, MOTION 2.**

- ENERGY 2: confident, not loud. Enterprise buyers scan for evidence, not spectacle.
- RHYTHM 3: compositions vary by page family (editorial product hero, centered resource hero, document-style trust pages, statement company hero), because 87 pages sharing one layout makes them indistinguishable.
- MOTION 2: entrance, hover and transition motion with a purpose. No endless decorative loops.

## Motion vocabulary

- Tokens: `--ease-out-expo`, `--ease-spring`, `--dur-fast/base/slow`.
- Reveals on scroll: rise, slide, scale and blur variants with stagger.
- Links draw their underline; primary buttons sweep a sheen; accordions open by height; client-side navigation fades the route in.
- Rules: animate transform and opacity only, respect `prefers-reduced-motion`, and never hide content from users without JavaScript (`.no-js` override + `<noscript>` styles).

## Composition rules

- Product, platform and developer pages open editorially: left aligned, wide, with the points in a side column.
- Solutions, industries and resources open centered: a pitch first, details beneath.
- Trust, legal, support and documentation read as documents: light header, compact type, rules instead of glows.
- Company opens as a statement: dark, oversized headline.

Reason: the section a page belongs to is the clearest signal of what the visitor expects.

## Motifs

- A gold rule under the eyebrow.
- One navy band with a single radial glow per page, never glow on every surface.
- 12/16px rounded surfaces; pills reserved for CTAs and status labels.

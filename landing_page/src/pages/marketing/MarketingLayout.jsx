import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Menu, X } from "lucide-react";
import { appUrl, isSignedIn } from "../../config/site";
import SiteFooter from "../../components/SiteFooter"; // used by the commented-out footer below
import LandingHeader from "../../components/LandingHeader";
import LandingFooter from "../../components/LandingFooter";
import BrandLogo from "../../components/BrandLogo";
import { HEADER_NAV } from "./siteNav";

/* ─────────────────────────────────────────────────────────────────────────────
   Shared chrome for every public marketing URL: sticky header with a
   keyboard-accessible mega menu, a mobile drawer, and the site footer.
   Styled to continue the Landing page — dark `#050e2f` bar over a light canvas.
   ───────────────────────────────────────────────────────────────────────────── */

function BrandMark() {
  return (
    <Link to="/" className="flex items-center group shrink-0" aria-label="Madhura home">
      <BrandLogo variant="on-dark" className="h-12" />
    </Link>
  );
}

function DesktopMenu({ item, open, onToggle, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => onToggle(item.label, true)}
      onMouseLeave={() => onToggle(item.label, false)}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => onToggle(item.label, !open)}
        className={`flex items-center gap-1 text-sm font-medium transition ${
          open ? "text-white" : "text-slate-300 hover:text-white"
        }`}
      >
        {item.label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50">
          <div className="w-[26rem] rounded-2xl bg-[#111e43] border border-white/10 shadow-2xl shadow-black/50 p-2 animate-scale-in">
            {item.children.map((child) => (
              <Link
                key={child.path}
                to={child.path}
                onClick={onClose}
                className="flex items-start gap-3 rounded-xl p-3 hover:bg-white/[0.06] transition group"
              >
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-blue-500/70 group-hover:bg-blue-400 shrink-0" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white">{child.label}</span>
                  <span className="block text-xs text-slate-400 leading-relaxed mt-0.5">
                    {child.desc}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Breadcrumbs({ page, light = false }) {
  if (!page) return null;
  const tone = light
    ? { base: "mb-4 text-xs text-slate-500", link: "hover:text-brand-navy transition", separator: "text-slate-400", section: "text-slate-600", current: "text-slate-800 font-medium" }
    : { base: "mb-4 text-xs text-slate-400", link: "hover:text-blue-300 transition", separator: "text-slate-500", section: "text-slate-300", current: "text-slate-200 font-medium" };
  return (
    <nav aria-label="Breadcrumb" className={tone.base}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className={tone.link}>
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        {page.section === "Documentation" ? (
          <li className={tone.current}>Documentation</li>
        ) : (
          <>
            <li className={tone.section}>{page.section}</li>
            <li aria-hidden="true">/</li>
            <li className={tone.current}>
              {page.meta?.title?.split("—")[0]?.split("|")[0]?.trim() || page.path}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

/* ── Hero variants ────────────────────────────────────────────────────────────
   Each page family opens differently so 87 URLs do not look like one page:
     editorial  product / platform / developers  (dark, left, points rail)
     centered   solutions / industries / resources (dark, centered, chip points)
     statement  company                           (dark, oversized statement)
     document   trust / legal / support / docs     (light, compact, ruled)
   ──────────────────────────────────────────────────────────────────────────── */

const HERO_VARIANTS = {
  Product: "editorial",
  Platform: "editorial",
  Developers: "editorial",
  Solutions: "centered",
  Industries: "centered",
  Resources: "centered",
  Company: "statement",
  Trust: "document",
  Legal: "document",
  Support: "document",
  Documentation: "document",
};

function HeroActions({ page, dark = true }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <Link
        to={page.hero.primaryCta.to}
        className="btn-sheen group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5 active:scale-95"
      >
        {page.hero.primaryCta.label}
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
      <Link
        to={page.hero.secondaryCta.to}
        className={
          dark
            ? "inline-flex items-center gap-2 border border-white/15 hover:border-white/30 hover:bg-white/5 text-slate-100 font-semibold text-sm px-7 py-3.5 rounded-full transition"
            : "inline-flex items-center gap-2 border border-slate-300 hover:border-brand-navy/40 hover:bg-slate-50 text-slate-700 font-semibold text-sm px-7 py-3.5 rounded-full transition"
        }
      >
        {page.hero.secondaryCta.label}
      </Link>
    </div>
  );
}

function HeroBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-300 bg-blue-500/10 border border-blue-400/20 rounded-full px-3 py-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
      {children}
    </span>
  );
}

function EditorialHero({ page }) {
  return (
    <section className="relative overflow-hidden bg-[#050e2f] text-white border-b border-white/[0.08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_10%_0%,rgba(37,99,235,0.28),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16">
        <Breadcrumbs page={page} />
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 hero-stagger">
            <HeroBadge>{page.hero.badge}</HeroBadge>
            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] max-w-3xl">
              {page.hero.title}
            </h1>
            <span aria-hidden="true" className="mt-5 block h-px w-16 bg-brand-gold/70" />
            <p className="mt-5 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              {page.hero.subtitle}
            </p>
            <HeroActions page={page} />
          </div>
          <ul className="lg:col-span-4 space-y-2.5 lg:border-l lg:border-white/10 lg:pl-8">
            {(page.hero.points || []).map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-gold shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CenteredHero({ page }) {
  return (
    <section className="relative overflow-hidden bg-[#050e2f] text-white border-b border-white/[0.08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_0%,rgba(37,99,235,0.32),transparent_70%)]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <Breadcrumbs page={page} />
        <div className="mx-auto max-w-3xl text-center hero-stagger">
          <HeroBadge>{page.hero.badge}</HeroBadge>
          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[52px] font-black tracking-tight leading-[1.06]">
            {page.hero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            {page.hero.subtitle}
          </p>
          <div className="flex justify-center">
            <HeroActions page={page} />
          </div>
          {page.hero.points?.length > 0 && (
            <ul className="mt-8 flex flex-wrap justify-center gap-2">
              {page.hero.points.map((point) => (
                <li
                  key={point}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function StatementHero({ page }) {
  return (
    <section className="relative overflow-hidden bg-[#050e2f] text-white border-b border-white/[0.08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_100%_0%,rgba(252,189,22,0.14),transparent_60%)]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <Breadcrumbs page={page} />
        <div className="hero-stagger">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
            {page.hero.badge}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.02]">
            {page.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            {page.hero.subtitle}
          </p>
          <HeroActions page={page} />
        </div>
        {page.hero.points?.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6">
            {page.hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function DocumentHero({ page }) {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <Breadcrumbs page={page} light />
        <div className="hero-stagger">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-navy">
            <span aria-hidden="true" className="h-px w-6 bg-brand-gold" />
            {page.hero.badge}
          </p>
          <h1 className="mt-3 max-w-3xl text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-brand-navy leading-tight">
            {page.hero.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {page.hero.subtitle}
          </p>
          <HeroActions page={page} dark={false} />
          {page.hero.points?.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-4">
              {page.hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-xs text-slate-500">
                  <Check size={13} className="text-brand-gold" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function MarketingHero({ page }) {
  if (!page?.hero) {
    return (
      <section className="bg-[#050e2f] text-white border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">
          <Breadcrumbs page={page} />
        </div>
      </section>
    );
  }
  const variant = HERO_VARIANTS[page.section] || "editorial";
  if (variant === "centered") return <CenteredHero page={page} />;
  if (variant === "statement") return <StatementHero page={page} />;
  if (variant === "document") return <DocumentHero page={page} />;
  return <EditorialHero page={page} />;
}

export default function MarketingLayout({ children, page }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const isAuthed = isSignedIn();

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [location.pathname]);

  const toggle = (label, next) => setOpenMenu(next ? label : null);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      {/* ─── ORIGINAL MARKETING HEADER (mega menu) — COMMENTED OUT ─────────────
          Kept for later: delete the <LandingHeader /> line below, then
          uncomment this whole block (Cmd+/ or Ctrl+/).
          It needs: openMenu / drawerOpen / toggle / isAuthed / BrandMark /
          DesktopMenu / HEADER_NAV — all still defined in this file.
          ───────────────────────────────────────────────────────────────────── */}
      {/*
      <header className="sticky top-0 z-50 bg-[#050e2f]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <BrandMark />

          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary">
            {HEADER_NAV.map((item) =>
              item.type === "menu" ? (
                <DesktopMenu
                  key={item.label}
                  item={item}
                  open={openMenu === item.label}
                  onToggle={toggle}
                  onClose={() => setOpenMenu(null)}
                />
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition ${
                      isActive ? "text-white" : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            {isAuthed ? (
              <a
                href={appUrl("/whatsapp")}
                className="hidden sm:inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-5 py-2.5 rounded-full transition hover:scale-105 active:scale-95"
              >
                Open workspace
                <ArrowRight size={15} />
              </a>
            ) : (
              <>
                <a
                  href={appUrl("/login")}
                  className="hidden sm:inline text-sm font-semibold text-slate-300 hover:text-white px-3 py-2 transition"
                >
                  Sign in
                </a>
                <a
                  href={appUrl("/signup")}
                  className="hidden sm:inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-5 py-2.5 rounded-full transition hover:scale-105 active:scale-95"
                >
                  Start free trial
                  <ArrowRight size={15} />
                </a>
              </>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className="xl:hidden text-slate-200 hover:text-white p-2 -mr-2"
            >
              {drawerOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {drawerOpen && (
          <div
            id="mobile-nav"
            className="xl:hidden border-t border-white/[0.08] bg-[#050e2f] max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5">
              {HEADER_NAV.map((item) =>
                item.type === "menu" ? (
                  <div key={item.label} className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setDrawerOpen(false)}
                        className="block text-sm text-slate-200 hover:text-white py-1"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setDrawerOpen(false)}
                    className="block text-sm font-medium text-slate-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2">
                {isAuthed ? (
                  <a
                    href={appUrl("/whatsapp")}
                    className="text-center bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-5 py-3 rounded-full"
                  >
                    Open workspace
                  </a>
                ) : (
                  <>
                    <a
                      href={appUrl("/signup")}
                      className="text-center bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-5 py-3 rounded-full"
                    >
                      Start free trial
                    </a>
                    <a
                      href={appUrl("/login")}
                      className="text-center text-sm font-semibold text-slate-300 hover:text-white py-2"
                    >
                      Sign in
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
      */}

      {/* The HOME page header, shown on every marketing URL (shared component). */}
      <LandingHeader />

      <main id="main-content">
        <MarketingHero page={page} />

        {children}
      </main>

      {/* ─── ORIGINAL MARKETING FOOTER (SiteFooter) — COMMENTED OUT ────────────
          Kept for later: delete the <LandingFooter /> line below, then
          uncomment <SiteFooter /> (Cmd+/ or Ctrl+/). Its import is still here.
          ───────────────────────────────────────────────────────────────────── */}
      {/* <SiteFooter /> */}

      {/* The HOME page footer, shown on every marketing URL (shared component). */}
      <LandingFooter />
    </div>
  );
}

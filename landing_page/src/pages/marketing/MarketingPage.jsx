import { Navigate, useLocation } from "react-router-dom";
import MarketingLayout from "./MarketingLayout";
import usePageMeta from "./usePageMeta";
import { getPageByPath } from "./content/index";
import { SITE_URL } from "../../config/site";
import StandardRenderer from "./renderers/StandardRenderer";
import ContactRenderer from "./renderers/ContactRenderer";
import CareersRenderer from "./renderers/CareersRenderer";
import DocsRenderer from "./renderers/DocsRenderer";
import LegalRenderer from "./renderers/LegalRenderer";
import HelpRenderer from "./renderers/HelpRenderer";
import GettingStartedRenderer from "./renderers/GettingStartedRenderer";
import BlogRenderer from "./renderers/BlogRenderer";
import TutorialsRenderer from "./renderers/TutorialsRenderer";
import VideosRenderer from "./renderers/VideosRenderer";
import CaseStudiesRenderer from "./renderers/CaseStudiesRenderer";
import FaqsRenderer from "./renderers/FaqsRenderer";
import CompareRenderer from "./renderers/CompareRenderer";

/* Resolves the current public URL to its content entry and picks the right
   renderer. Unknown /product/x or /legal/x paths fall back to the homepage
   rather than the authenticated app's catch-all. */

const RENDERERS = {
  standard: StandardRenderer,
  contact: ContactRenderer,
  careers: CareersRenderer,
  docs: DocsRenderer,
  legal: LegalRenderer,
  help: HelpRenderer,
  "getting-started": GettingStartedRenderer,
  blog: BlogRenderer,
  tutorials: TutorialsRenderer,
  videos: VideosRenderer,
  "case-studies": CaseStudiesRenderer,
  faqs: FaqsRenderer,
  compare: CompareRenderer,
};

const titleCase = (value) =>
  value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

/** Home > Section > Page, with absolute URLs as Google requires. */
function breadcrumbJsonLd(page) {
  const segments = (page?.path || "").split("/").filter(Boolean);
  if (!segments.length) return undefined;

  const pageName = (page.meta?.title || segments[segments.length - 1])
    .split(" | ")[0]
    .split(" — ")[0]
    .trim();

  let current = "";
  const crumbs = segments.map((segment, index) => {
    current += `/${segment}`;
    const isLast = index === segments.length - 1;
    return {
      "@type": "ListItem",
      position: index + 2,
      name: isLast ? pageName : titleCase(segment),
      item: `${SITE_URL}${current}`,
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...crumbs,
    ],
  };
}

/** Article schema for long-form guide pages (page.article = { published }). */
function articleJsonLd(page) {
  if (!page?.article) return null;
  return {
    "@type": "Article",
    headline: (page.meta?.title || "").split(" | ")[0],
    description: page.meta?.description,
    datePublished: page.article.published,
    dateModified: page.article.updated || page.article.published,
    author: { "@type": "Organization", name: "Madhura", url: `${SITE_URL}/` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    image: `${SITE_URL}/og-cover.png`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${page.path}` },
  };
}

function pageJsonLd(page) {
  const nodes = [];
  const crumbs = breadcrumbJsonLd(page);
  if (crumbs) {
    const rest = { ...crumbs };
    delete rest["@context"];
    nodes.push(rest);
  }
  const article = articleJsonLd(page);
  if (article) nodes.push(article);
  if (!nodes.length) return undefined;
  return { "@context": "https://schema.org", "@graph": nodes };
}

export default function MarketingPage() {
  const { pathname } = useLocation();
  const page = getPageByPath(pathname);

  usePageMeta({
    title: page?.meta?.title || "Madhura — WhatsApp CRM & Automation",
    description: page?.meta?.description,
    path: page?.path,
    type: page?.article ? "article" : "website",
    jsonLd: pageJsonLd(page),
  });

  if (!page) return <Navigate to="/" replace />;

  const Renderer = RENDERERS[page.renderer] || StandardRenderer;

  return (
    <MarketingLayout page={page}>
      <Renderer page={page} />
    </MarketingLayout>
  );
}

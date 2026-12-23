import { useEffect } from "react";
import { SITE_URL } from "../../config/site";

/* Per-page document metadata -------------------------------------------------------
   React apps ship a single index.html, so every marketing URL needs its title,
   description and Open Graph tags injected on mount. Canonical and og:url are
   always built from SITE_URL (never window.location) so preview hosts and
   localhost cannot compete with the production domain. An optional `jsonLd`
   object is dropped into the head as a single script tag per page.
   --------------------------------------------------------------------------------- */

const META_NAME = "name";
const META_PROP = "property";
const DEFAULT_IMAGE = "/og-cover.png";

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const absolute = (value) => {
  if (!value) return undefined;
  return value.startsWith("http") ? value : `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;
};

export default function usePageMeta({
  title,
  description,
  path,
  type = "website",
  image = DEFAULT_IMAGE,
  robots = "index, follow, max-image-preview:large",
  jsonLd,
}) {
  // Serialized so an inline object literal does not re-run the effect every render.
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const normalizedPath = path ? `/${path.replace(/^\/+|\/+$/g, "")}` : "/";
    const url = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;
    const imageUrl = absolute(image);
    const jsonLdId = "page-jsonld";

    if (title) document.title = title;
    upsertMeta(META_NAME, "description", description);
    upsertMeta(META_NAME, "robots", robots);

    upsertMeta(META_PROP, "og:site_name", "Madhura");
    upsertMeta(META_PROP, "og:title", title);
    upsertMeta(META_PROP, "og:description", description);
    upsertMeta(META_PROP, "og:url", url);
    upsertMeta(META_PROP, "og:type", type);
    upsertMeta(META_PROP, "og:image", imageUrl);

    upsertMeta(META_NAME, "twitter:card", "summary_large_image");
    upsertMeta(META_NAME, "twitter:title", title);
    upsertMeta(META_NAME, "twitter:description", description);
    upsertMeta(META_NAME, "twitter:image", imageUrl);

    upsertLink("canonical", url);

    document.getElementById(jsonLdId)?.remove();
    if (jsonLdString) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = jsonLdId;
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }
  }, [title, description, path, type, image, robots, jsonLdString]);
}

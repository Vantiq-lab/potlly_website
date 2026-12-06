import type { Metadata } from "next";
import { site } from "@/constants/site";

/**
 * Next.js merges metadata shallowly, so a page that sets only `title` and
 * `description` inherits the root layout's whole `openGraph` and `twitter`
 * objects — every shared link would then show the home page's title and URL.
 * Build each page's metadata here so search and social tags always agree.
 */

/** The card rendered by app/opengraph-image.tsx. A page that sets its own
 * `openGraph` loses the file-based image, so name it explicitly. */
const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
};

type PageSeo = {
  title: string;
  description: string;
  /** Path from the site root, e.g. "/about". Becomes the canonical and og:url. */
  path: string;
  /** Use the title as-is instead of appending " · Potlly". */
  absoluteTitle?: boolean;
  robots?: Metadata["robots"];
};

export function pageMetadata({ title, description, path, absoluteTitle, robots }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage.url],
    },
    ...(robots ? { robots } : {}),
  };
}

/** schema.org BreadcrumbList for a page, from the home page down. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path}`,
    })),
  };
}

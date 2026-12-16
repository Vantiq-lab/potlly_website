import type { Metadata } from "next";
import { site } from "@/constants/site";
import { cities } from "@/constants/cities";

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

/** Stable id that every page's structured data uses to point at Potlly itself. */
export const organizationId = `${site.url}/#organization`;

/**
 * schema.org Organization, rendered on every page from the root layout so AI
 * answer engines and search see the same name, description, contact and
 * service area wherever they land. Keep it in step with llms.txt.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: site.url,
    description:
      "Potlly is an app and web app that connects people across Canada with independent Nigerian and African home cooks nearby. Customers order cooked meals, from everyday plates to party trays, straight from the cook. It is not a grocery store or a restaurant.",
    email: site.contact.general,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo/512x512.png`,
      width: 512,
      height: 512,
    },
    areaServed: [
      { "@type": "Country", name: "Canada" },
      ...cities.map((c) => ({
        "@type": "City",
        name: c.name,
        containedInPlace: { "@type": "AdministrativeArea", name: c.province },
      })),
    ],
    parentOrganization: {
      "@type": "Organization",
      name: site.parent.name,
      url: site.parent.url,
    },
    sameAs: [...(site.apps.ios ? [site.apps.ios] : []), site.webApp, ...site.socials.map((s) => s.href)],
  };
}

/** schema.org FAQPage from the same question/answer pairs shown on the page. */
export function faqJsonLd(faqs: readonly (readonly [string, string])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Hero } from "@/components/marketing/hero";
import { Manifesto } from "@/components/marketing/manifesto";
import { Moments } from "@/components/marketing/moments";
import { Community } from "@/components/marketing/community";
import { Reviews } from "@/components/marketing/reviews";
import { Practical } from "@/components/marketing/practical";
import { AppPromo } from "@/components/marketing/app-promo";
import { CookInvite } from "@/components/marketing/cook-invite";
import { FinalCta } from "@/components/marketing/benefits";
import { site } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

/** Structured data describing what Potlly is, for search results. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-CA",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      description:
        "A marketplace that helps people across Canada find local Nigerian and African food entrepreneurs and small kitchens nearby, and helps those kitchens list their menus.",
      email: site.contact.general,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/logo/512x512.png`,
        width: 512,
        height: 512,
      },
      areaServed: { "@type": "Country", name: "Canada" },
      sameAs: [...(site.apps.ios ? [site.apps.ios] : []), ...site.socials.map((s) => s.href)],
    },
    {
      "@type": "MobileApplication",
      "@id": `${site.url}/#mobile-app`,
      name: site.name,
      operatingSystem: "iOS",
      applicationCategory: "FoodApplication",
      url: site.apps.ios,
      downloadUrl: site.apps.ios,
      offers: { "@type": "Offer", price: 0, priceCurrency: "CAD" },
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      {/* Feeling first: the story, the people it is for, the people who cook. */}
      <Hero />
      <Manifesto />
      <Moments />
      <Community />
      {/* Then the product itself (the app and the web app), the proof, and the practical bits. */}
      <AppPromo />
      <Reviews />
      <Practical />
      <CookInvite />
      <FinalCta />
    </>
  );
}

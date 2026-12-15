import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd, faqJsonLd, organizationId, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { StatementHero } from "@/components/site/statement-hero";
import { Container, Eyebrow } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { FinalCta } from "@/components/marketing/benefits";
import { IconArrowRight, IconCheck } from "@/components/ui/icons";
import { cities, cityPath } from "@/constants/cities";
import { site } from "@/constants/site";

/**
 * Party and owambe orders. It exists so people asking search or an AI
 * assistant for "party jollof and chicken near me" get a direct answer. Like
 * every marketing page it sells the feeling and the app, not a menu: no dish
 * grid, no prices. Kitchens set their own trays, prices and notice periods, so
 * never promise more than that here.
 */
export const metadata: Metadata = pageMetadata({
  title: "Nigerian party food: party jollof, chicken & small chops",
  description:
    "Planning a party or owambe? Pre-order party jollof, chicken and small chops trays from Nigerian and African home cooks near you, anywhere in Canada.",
  path: "/nigerian-party-food",
});

const path = "/nigerian-party-food";

const occasions = [
  {
    title: "The owambe",
    body: "Aso ebi sorted, DJ booked, canopy up. Party jollof and peppered chicken by the tray, so you can dance at your own party.",
    image: "/food/story-table.webp",
    alt: "Trays of jollof rice, grilled chicken and fried plantain being packed for a gathering",
  },
  {
    title: "The naming ceremony",
    body: "The house fills up from noon. Small chops as people arrive, jollof for everyone, and nobody’s mum stuck in the kitchen all day.",
    image: "/food/dish-puff-puff.webp",
    alt: "A plate of golden brown puff puff",
  },
  {
    title: "The office party",
    body: "Your coworkers have heard about jollof for years. Bring a tray from a real Nigerian kitchen and settle it.",
    image: "/food/dish-party-jollof.webp",
    alt: "A plate of smoky party jollof rice with fried plantain and chicken",
  },
];

const steps = [
  {
    title: "Find a cook near the venue",
    body: "Add the party address in the iPhone app or at app.potlly.com. You’ll see the kitchens that deliver there, with their menus, prices and reviews.",
  },
  {
    title: "Pre-order for your date",
    body: "Pick the day and time you need the food. For trays, order a few days ahead so the cook can shop and plan around your party.",
  },
  {
    title: "Pay the cook directly",
    body: "By e-Transfer or cash. For big orders a cook may ask for a deposit by e-Transfer before they start. Potlly adds no fee.",
  },
];

const cityNames = cities.map((c) => c.name).join(", ").replace(/, ([^,]*)$/, " and $1");

/** Shown on the page and mirrored in FAQPage data: keep them identical. */
const faqs: [question: string, answer: string][] = [
  [
    "Where can I order party jollof and chicken near me?",
    "On Potlly. Nigerian and African home cooks list their kitchens on Potlly, and some offer party trays such as party jollof with chicken, fried rice and small chops. Open the iPhone app or app.potlly.com, add the party address and you’ll see the cooks who deliver there.",
  ],
  [
    "Is Potlly a catering company?",
    "No. Potlly is an app that connects you with independent home cooks near you. Some of them cook for parties and events, and each one sets its own menu, tray sizes, prices and delivery.",
  ],
  [
    "How far ahead should I order party food?",
    "For trays, order at least a few days ahead, and earlier for a large owambe. Check the kitchen’s description for how much notice it needs, and use pre-order in the app to set the date and time.",
  ],
  [
    "How many people does a tray feed?",
    "It depends on the kitchen, because tray sizes aren’t standard. Check the menu description or ask the cook how many people a tray serves before you order.",
  ],
  [
    "Which cities can I order party food in?",
    `Potlly has cooks in ${cityNames}. Cooks can list their kitchens anywhere in Canada, so add your address to see who delivers to your party.`,
  ],
  [
    "How do I pay for a party order?",
    "You pay the cook directly by Interac e-Transfer or cash. For large orders, a cook may ask for a deposit or full payment by e-Transfer before they buy ingredients. Potlly doesn’t process payments and adds no fee.",
  ],
];

const structuredData = [
  breadcrumbJsonLd([{ name: "Nigerian party food", path }]),
  faqJsonLd(faqs),
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Nigerian & African party food from local home cooks",
    serviceType: "Party food trays from local home cooks",
    description: metadata.description,
    url: `${site.url}${path}`,
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "Canada" },
  },
];

export default function PartyFoodPage() {
  return (
    <>
      {structuredData.map((d) => (
        <JsonLd key={d["@type"]} data={d} />
      ))}

      <StatementHero
        eyebrow="Parties & owambe"
        title="Throw the party."
        answer="Let a home cook make the jollof."
        lead="Birthdays, naming ceremonies, graduations, a proper owambe. Find a Nigerian or African home cook near you who makes party jollof, chicken and small chops by the tray, and pre-order for your date."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href={site.webApp} size="lg">
            Find a cook on the web
            <IconArrowRight className="size-[1.15rem]" />
          </ButtonLink>
          <ButtonLink href={site.apps.ios ?? "/#app"} variant="secondary" size="lg">
            Get the iPhone app
          </ButtonLink>
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium text-ink-2">
          {["Real home cooks", "Pre-order for your date", "Pay by e-Transfer or cash"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <IconCheck className="size-4 text-leaf" strokeWidth={2.4} />
              {t}
            </span>
          ))}
        </p>
      </StatementHero>

      {/* The occasions people plan around. */}
      <section aria-labelledby="occasions-heading" className="pb-20 pt-6 sm:pb-28 sm:pt-10">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="occasions-heading"
              className="font-headline text-[clamp(2rem,1.3rem+3vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink"
            >
              Enjoy your own party for once.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lead text-ink-2">
              Party jollof tastes like a party because someone stood over the pot for hours. This time,
              let it be a cook who does it every weekend.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:gap-5">
            {occasions.map((o, i) => (
              <li
                key={o.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-charcoal p-7 text-white shadow-[var(--shadow-lift)] sm:aspect-[16/11] sm:p-9 lg:aspect-[4/5]"
              >
                <Image
                  src={o.image}
                  alt={o.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 92vw, 25rem"
                  className="-z-10 object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,15,11,0)_15%,rgba(20,15,11,0.62)_50%,rgba(20,15,11,0.94))]"
                />
                <h3 className="font-headline text-[clamp(1.5rem,1.2rem+1.1vw,2rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  {o.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">{o.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Planning it, in three short steps. */}
      <section aria-labelledby="steps-heading" className="border-y border-line bg-shell py-16 sm:py-20">
        <Container>
          <Eyebrow>How to plan it</Eyebrow>
          <h2 id="steps-heading" className="mt-4 text-h2 text-ink">
            Sorted before the aso ebi arrives.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-card border border-line bg-white p-6 shadow-[var(--shadow-sm)]">
                <p className="text-[0.75rem] font-bold uppercase tracking-[0.18em] text-ember-dark">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-headline text-[1.0625rem] font-bold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* The questions people ask search and AI assistants; mirrored in FAQPage data. */}
      <section aria-labelledby="faq-heading" className="py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Good to know</Eyebrow>
            <h2 id="faq-heading" className="mt-4 text-h2 text-ink">
              Party food: your questions
            </h2>
          </div>
          <dl className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
            {faqs.map(([q, a]) => (
              <div key={q} className="rounded-card border border-line bg-white p-6 shadow-[var(--shadow-sm)]">
                <dt className="font-headline text-[1.0625rem] font-bold text-ink">{q}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Cooks who do trays land here too. */}
      <section className="pb-8">
        <Container>
          <div className="flex flex-col gap-6 rounded-[2rem] border border-line bg-white p-8 shadow-[var(--shadow-card)] sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-headline text-[1.5rem] font-bold tracking-[-0.02em] text-ink">
                Do you cook for parties?
              </h2>
              <p className="mt-2 leading-relaxed text-ink-2">
                List your kitchen free and get found by the people planning the next owambe. No commission, and
                you set your own tray prices.
              </p>
            </div>
            <ButtonLink href="/become-a-kitchen" variant="secondary" size="lg">
              List your kitchen
              <IconArrowRight className="size-[1.15rem]" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Links to the city pages. */}
      <section aria-labelledby="cities-heading" className="py-12">
        <Container>
          <h2
            id="cities-heading"
            className="font-headline text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-ink-3"
          >
            Nigerian food near you
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c.slug)}
                  className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-[0.9375rem] font-medium text-ink-2 transition-colors hover:border-ink/25 hover:text-ink"
                >
                  Nigerian food in {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}

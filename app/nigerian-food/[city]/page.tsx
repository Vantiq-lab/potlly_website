import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbJsonLd, faqJsonLd, organizationId, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { StatementHero } from "@/components/site/statement-hero";
import { Container, Eyebrow } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { FinalCta } from "@/components/marketing/benefits";
import { IconArrowRight, IconCheck, IconPin } from "@/components/ui/icons";
import { cities, cityFaqs, cityPath, getCity, orList } from "@/constants/cities";
import { site } from "@/constants/site";

type Props = { params: Promise<{ city: string }> };

/** Only the cities in constants/cities.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).city);
  if (!city) return {};
  return pageMetadata({
    title: `Nigerian & African food in ${city.name}`,
    description: city.description,
    path: cityPath(city.slug),
  });
}

export default async function CityPage({ params }: Props) {
  const city = getCity((await params).city);
  if (!city) notFound();

  const faqs = cityFaqs(city);
  const otherCities = cities.filter((c) => c.slug !== city.slug);
  const steps = [
    { title: `Add your ${city.name} address`, body: "Open the iPhone app or app.potlly.com. No account needed to look around." },
    { title: "Pick your cook", body: "See each kitchen’s menu, prices, delivery area and what other customers thought." },
    { title: "Order and pay the cook", body: "Order now or pre-order for later, then pay by e-Transfer or cash. Potlly adds no fee." },
  ];

  const structuredData = [
    breadcrumbJsonLd([
      { name: "Nigerian food in Canada", path: "/nigerian-food" },
      { name: city.name, path: cityPath(city.slug) },
    ]),
    faqJsonLd(faqs),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Nigerian & African home cooking in ${city.name}`,
      serviceType: "Home-cooked meal ordering from local cooks",
      description: city.description,
      url: `${site.url}${cityPath(city.slug)}`,
      provider: { "@id": organizationId },
      areaServed: {
        "@type": "City",
        name: city.name,
        containedInPlace: { "@type": "AdministrativeArea", name: city.province },
      },
    },
  ];

  return (
    <>
      {structuredData.map((d) => (
        <JsonLd key={d["@type"]} data={d} />
      ))}

      <StatementHero
        eyebrow={`${city.name}, ${city.province}`}
        title={`Nigerian & African food in ${city.name}.`}
        answer={city.answer}
        lead={city.lead}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href={site.webApp} size="lg">
            Order on the web
            <IconArrowRight className="size-[1.15rem]" />
          </ButtonLink>
          <ButtonLink href={site.apps.ios ?? "/#app"} variant="secondary" size="lg">
            Get the iPhone app
          </ButtonLink>
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium text-ink-2">
          {["Real home cooks", "Reviews from real orders", "Pay by e-Transfer or cash"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <IconCheck className="size-4 text-leaf" strokeWidth={2.4} />
              {t}
            </span>
          ))}
        </p>
      </StatementHero>

      {/* The local story, and the places people search from. */}
      <section aria-labelledby="story-heading" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <Eyebrow>Not a restaurant. A cook.</Eyebrow>
              <h2 id="story-heading" className="mt-4 text-h2 text-ink">
                Home cooking, all over {city.name}.
              </h2>
            </div>
            <div className="max-w-2xl">
              {city.story.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 text-lead text-ink-2 first:mt-0">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-card border border-line bg-shell p-6 sm:p-8">
            <h3 className="font-headline text-[1rem] font-bold text-ink">
              Wherever you are in {city.name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {city.neighbourhoods.map((n) => (
                <li
                  key={n}
                  className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.875rem] text-ink-2"
                >
                  <IconPin className="size-3.5 text-ember-dark" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-2">
              Studying at {orList(city.campuses)}? Add your residence address to see who delivers to you.
            </p>
          </div>
        </Container>
      </section>

      {/* Moments people in this city will recognise. */}
      <section aria-labelledby="moments-heading" className="pb-20 sm:pb-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="moments-heading"
              className="font-headline text-[clamp(2rem,1.3rem+3vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink"
            >
              For every kind of hungry in {city.name}.
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:gap-5">
            {city.moments.map((m, i) => (
              <li
                key={m.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-charcoal p-7 text-white shadow-[var(--shadow-lift)] sm:aspect-[16/11] sm:p-9 lg:aspect-[4/5]"
              >
                <Image
                  src={m.image}
                  alt={m.alt}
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
                  {m.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">{m.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How ordering works, in three short steps. */}
      <section aria-labelledby="steps-heading" className="border-y border-line bg-shell py-16 sm:py-20">
        <Container>
          <Eyebrow>How it works</Eyebrow>
          <h2 id="steps-heading" className="mt-4 text-h2 text-ink">
            As easy as ordering from someone you know.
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

      {/* Questions people in this city ask; mirrored in the FAQPage data above. */}
      <section aria-labelledby="faq-heading" className="py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Good to know</Eyebrow>
            <h2 id="faq-heading" className="mt-4 text-h2 text-ink">
              Nigerian food in {city.name}: your questions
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

      {/* Cooks searching for their own city land here too. */}
      <section className="pb-8">
        <Container>
          <div className="flex flex-col gap-6 rounded-[2rem] border border-line bg-white p-8 shadow-[var(--shadow-card)] sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-headline text-[1.5rem] font-bold tracking-[-0.02em] text-ink">
                Cook Nigerian or African food in {city.name}?
              </h2>
              <p className="mt-2 leading-relaxed text-ink-2">
                List your kitchen free and reach the people near you who miss home. No commission, and you set your own prices.
              </p>
            </div>
            <ButtonLink href="/become-a-kitchen" variant="secondary" size="lg">
              List your kitchen
              <IconArrowRight className="size-[1.15rem]" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Links to the other city pages. */}
      <section aria-labelledby="cities-heading" className="py-12">
        <Container>
          <h2
            id="cities-heading"
            className="font-headline text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-ink-3"
          >
            Potlly in other cities
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {otherCities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c.slug)}
                  className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-[0.9375rem] font-medium text-ink-2 transition-colors hover:border-ink/25 hover:text-ink"
                >
                  Nigerian food in {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/nigerian-food"
                className="inline-flex rounded-full px-4 py-2 text-[0.9375rem] font-semibold text-ember-dark underline decoration-ember/30 underline-offset-4"
              >
                All cities
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}

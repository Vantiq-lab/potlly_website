import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { StatementHero } from "@/components/site/statement-hero";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { FinalCta } from "@/components/marketing/benefits";
import { IconArrowRight } from "@/components/ui/icons";
import { cities, cityPath } from "@/constants/cities";
import { site } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "Nigerian & African food across Canada",
  description:
    "Find Nigerian and African home cooks in Toronto, Brampton, Mississauga, Calgary, Edmonton, Ottawa, Winnipeg and Montreal. Order on Potlly, in the app or online.",
  path: "/nigerian-food",
});

export default function CitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Nigerian food in Canada", path: "/nigerian-food" }])} />

      <StatementHero
        eyebrow="Potlly across Canada"
        title="Nigerian & African food near you."
        answer="City by city."
        lead="Wherever you’ve landed, there’s a cook nearby making the food you grew up on. Pick your city to see what Potlly looks like where you live."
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
      </StatementHero>

      <section aria-label="Cities" className="pb-20 sm:pb-28">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c.slug)}
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-[var(--shadow-sm)] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink/25"
                >
                  <span className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink-3">
                    {c.province}
                  </span>
                  <span className="mt-2 font-headline text-[1.375rem] font-bold tracking-[-0.02em] text-ink">
                    Nigerian food in {c.name}
                  </span>
                  <span className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">
                    {c.neighbourhoods.slice(0, 3).join(", ")} and more
                  </span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-ember-dark">
                    See {c.name}
                    <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-12 max-w-2xl text-center leading-relaxed text-ink-2">
            Somewhere else in Canada? Cooks list their kitchens wherever they are, so open Potlly with your
            address to see who cooks near you.
          </p>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}

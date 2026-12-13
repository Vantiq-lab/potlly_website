import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { StatementHero } from "@/components/site/statement-hero";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "About Potlly: helping you find the taste of home in Canada",
  description:
    "Why Potlly exists: so anyone in Canada missing the taste of home can find Nigerian and African cooks nearby. No commission, no markup, nothing in between.",
  path: "/about",
  absoluteTitle: true,
});

const promises = [
  {
    title: "The cook sets the price.",
    body: "No commission, no service fee. What a kitchen charges is what you pay, and the kitchen keeps every dollar.",
  },
  {
    title: "Hungry people shouldn’t fill in forms.",
    body: "You can see every dish and kitchen near you without an account. We only ask you to sign up when you’re ready to order.",
  },
  {
    title: "It stays between you and the cook.",
    body: "Potlly passes your order to the kitchen and shows you where it is. The cook makes it, delivers it and is paid directly by e-Transfer or cash. We never hold your money.",
  },
  {
    title: "We only say what’s true.",
    body: "No invented user counts, no borrowed logos, no badges we didn’t earn. If a number isn’t real, it doesn’t go on the page.",
  },
];

export default function AboutPage() {
  return (
    <>
      <StatementHero
        eyebrow="About Potlly"
        title="Home is a taste."
        answer="We help you find it."
        lead="Potlly is for everyone who has stood in a Canadian kitchen missing a plate from home, and for the cooks nearby who know exactly how to make it."
      />

      {/* The origin story, told plainly and at reading size. */}
      <section aria-labelledby="origin-heading" className="pb-24 sm:pb-32">
        <Container>
          <figure
            data-reveal
            className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-sand shadow-[var(--shadow-lift)] sm:aspect-[2/1] sm:rounded-[2.5rem]"
          >
            <Image
              src="/food/cta-spread.webp"
              alt="A home table laid with shared dishes, drinks and snacks"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1248px) 100vw, 72rem"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(20,15,11,0.7))]"
            />
            <figcaption className="absolute bottom-6 left-6 max-w-md font-headline text-[clamp(1.25rem,1rem+1vw,1.875rem)] font-bold leading-tight tracking-[-0.02em] text-white sm:bottom-10 sm:left-10">
              The table you grew up around.
            </figcaption>
          </figure>

          <div className="mx-auto mt-20 grid max-w-5xl gap-10 sm:mt-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <h2
              id="origin-heading"
              className="font-headline text-[clamp(2rem,1.3rem+2.8vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink"
            >
              It started with a WhatsApp group.
            </h2>
            <div className="text-[1.0625rem] leading-[1.75] text-ink-2">
              <p>
                Some of the best Nigerian and African food in Canada doesn&rsquo;t come from a
                restaurant. It comes from an aunty&rsquo;s kitchen, a mum cooking for the whole street,
                a cook who learned from her grandmother. They cook to order, in portions people can
                afford, usually a short drive away.
              </p>
              <p className="mt-5">
                But you could only find them if you were already in the group chat. The student who
                arrived last month wasn&rsquo;t. Neither was the family that just moved cities, or the
                friend who wanted to try jollof for the first time.
              </p>
              <p className="mt-5">
                The delivery apps didn&rsquo;t fix it. Their numbers are built for restaurants with
                margin to give away, and a cook selling a plate of jollof can&rsquo;t hand a third of
                it to a platform.
              </p>
              <p className="mt-5 font-semibold text-ink">
                So we built the smallest thing that does: a front door for every cook, and a way for
                everyone missing home to find one.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Promises, set like a manifesto. */}
      <section
        aria-labelledby="promises-heading"
        className="relative isolate overflow-hidden bg-charcoal py-24 text-white sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 size-[36rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-ember/18 blur-[130px]"
        />
        <Container>
          <div className="mx-auto max-w-5xl">
            <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-amber">
              What we hold to
            </p>
            <h2
              id="promises-heading"
              className="mt-5 font-headline text-[clamp(2.25rem,1.3rem+3.8vw,4.5rem)] font-bold leading-[1] tracking-[-0.04em]"
            >
              Four promises we keep.
            </h2>

            <ol className="mt-14 divide-y divide-white/12 border-y border-white/12 sm:mt-20">
              {promises.map((p, i) => (
                <li
                  key={p.title}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                  className="grid gap-3 py-8 sm:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-8 sm:py-10"
                >
                  <span
                    aria-hidden="true"
                    className="font-headline text-[1rem] font-bold tracking-[0.08em] text-amber"
                  >
                    0{i + 1}
                  </span>
                  <h3 className="font-headline text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.03em]">
                    {p.title}
                  </h3>
                  <p className="text-[1rem] leading-relaxed text-white/65 sm:pt-1.5">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Who it is for, in one breath, then the two doors in. */}
      <section aria-labelledby="for-heading" className="py-24 sm:py-32">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2
              id="for-heading"
              className="font-headline text-[clamp(1.75rem,1.15rem+2.6vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.035em] text-ink"
            >
              For the student in their first winter. The family planning Sunday. The friend about
              to try jollof.{" "}
              <span className="text-ink/45">And the cook who makes it all taste like home.</span>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/#app" size="lg">
                Get Potlly
                <IconArrowRight className="size-[1.15rem]" />
              </ButtonLink>
              <ButtonLink href="/become-a-kitchen" variant="secondary" size="lg">
                List your kitchen
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

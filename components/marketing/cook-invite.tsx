import Image from "next/image";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight, IconCheck } from "@/components/ui/icons";

/**
 * The invitation to cooks, told from the other side of the same story: the
 * person missing home is the cook's customer. Tools and features live on
 * /become-a-kitchen.
 */
export function CookInvite() {
  return (
    <section
      id="for-kitchens"
      aria-labelledby="cooks-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-charcoal py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 size-[34rem] rounded-full bg-ember/16 blur-[120px]"
      />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-20">
          <div>
            <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-amber">
              For cooks
            </p>
            <h2
              id="cooks-heading"
              className="mt-5 font-headline text-[clamp(2.25rem,1.3rem+3.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.04em]"
            >
              Your cooking is someone&rsquo;s taste of home.
            </h2>
            <p className="mt-7 max-w-xl text-lead text-white/70">
              Right now, a student near you is missing their mum&rsquo;s stew. A family is planning
              a party. A newcomer wants one meal that feels familiar. Potlly helps them find you.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="/become-a-kitchen" size="lg">
                List your kitchen
                <IconArrowRight className="size-[1.15rem]" />
              </ButtonLink>
              <ButtonLink href="/how-it-works" variant="onDark" size="lg">
                How it works
              </ButtonLink>
            </div>
            <p className="mt-5 flex items-center gap-2 text-[0.875rem] text-white/55">
              <IconCheck className="size-4 text-leaf" strokeWidth={2.4} />
              Free to list. You keep every dollar of every order.
            </p>
          </div>

          <figure
            data-reveal
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-charcoal-2 shadow-[var(--shadow-device)] lg:max-w-none"
          >
            <Image
              src="/food/story-pot.webp"
              alt="A cook stirring a large pot of Nigerian stew"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 28rem, 32rem"
              className="object-cover"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}

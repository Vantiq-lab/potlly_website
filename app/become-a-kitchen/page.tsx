import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { StatementHero } from "@/components/site/statement-hero";
import { Container, Eyebrow } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { KitchenBenefits } from "@/components/marketing/benefits";
import { PhoneFrame } from "@/components/app-ui/phone-frame";
import { KitchenProfileScreen } from "@/components/app-ui/screens";
import { IconArrowRight, IconCheck, IconMail } from "@/components/ui/icons";
import { site } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "Sell your Nigerian & African home cooking in Canada",
  description:
    "Cook Nigerian or African food? List your kitchen on Potlly for free and reach the students, newcomers and families near you who miss home. No commission.",
  path: "/become-a-kitchen",
});

const checklist = [
  "A phone number you can be reached on",
  "A few clear photos of your food and your kitchen",
  "The dishes you want to sell, with prices",
  "The areas you are willing to deliver to",
];

/** The journey every cook on Potlly recognises, told in three beats. */
const beats = [
  {
    step: "Be found",
    title: "By people who don’t have your number yet.",
    body: "The student who landed last month. The family that just moved to your side of town. They’re searching for your egusi right now. Potlly puts your kitchen where they’ll see it.",
    image: "/food/dish-egusi.webp",
    alt: "Egusi soup with pounded yam",
  },
  {
    step: "Be trusted",
    title: "Every good plate builds your name.",
    body: "Reviews add up to a rating that follows your kitchen, so the next customer already knows you cook like home before they order.",
    image: "/food/dish-party-jollof.webp",
    alt: "Party jollof rice with fried plantain",
  },
  {
    step: "Be your own boss",
    title: "Your food. Your prices. Your hours.",
    body: "Set what you charge and where you deliver. Pause when life gets busy. Potlly takes no cut, so every dollar of every order is yours.",
    image: "/food/story-pot.webp",
    alt: "A cook stirring a large pot of stew",
  },
];

const mailto = `mailto:${site.contact.general}?subject=${encodeURIComponent("I want to list my kitchen")}`;

export default function BecomeAKitchenPage() {
  return (
    <>
      <StatementHero
        eyebrow="For cooks"
        title="You cook like home."
        answer="Let more people taste it."
        lead="Somewhere near you, a student is missing their mum’s stew and a family is planning a party. Potlly puts your kitchen where they can find it. Free to list, and every dollar is yours."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="#start" size="lg">
            List your kitchen
            <IconArrowRight className="size-[1.15rem]" />
          </ButtonLink>
          <ButtonLink href="/how-it-works" variant="secondary" size="lg">
            See how it works
          </ButtonLink>
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium text-ink-2">
          {["Free to list", "No commission on orders", "You set your own prices"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <IconCheck className="size-4 text-leaf" strokeWidth={2.4} />
              {t}
            </span>
          ))}
        </p>
      </StatementHero>

      {/* The feeling first: where every cook starts, and where Potlly takes them. */}
      <section aria-labelledby="journey-heading" className="pb-24 pt-10 sm:pb-32 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="journey-heading"
              className="font-headline text-[clamp(2.25rem,1.3rem+3.8vw,4.5rem)] font-bold leading-[1] tracking-[-0.04em] text-ink"
            >
              From the group chat to a front door.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lead text-ink-2">
              You started cooking for family. Then friends. Then a WhatsApp group that got too big to
              manage. That&rsquo;s the hard part done. Here&rsquo;s what comes next.
            </p>
          </div>

          <ol className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-3 lg:gap-5">
            {beats.map((b, i) => (
              <li
                key={b.step}
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-charcoal p-7 text-white shadow-[var(--shadow-lift)] sm:aspect-[16/11] sm:p-9 lg:aspect-[4/5]"
              >
                <Image
                  src={b.image}
                  alt={b.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 92vw, 25rem"
                  className="-z-10 object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,15,11,0)_15%,rgba(20,15,11,0.62)_50%,rgba(20,15,11,0.94))]"
                />
                <p className="text-[0.75rem] font-bold uppercase tracking-[0.18em] text-amber">
                  {String(i + 1).padStart(2, "0")} &middot; {b.step}
                </p>
                <h3 className="mt-3 font-headline text-[clamp(1.5rem,1.2rem+1.1vw,2rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  {b.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">{b.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <KitchenBenefits
        eyebrow="The practical bits"
        title="Simple tools. Your rules."
        lead="Everything runs from the Potlly app: describe your kitchen, publish your menu, and take orders from people nearby. Nothing you don’t need."
      />

      {/* What your listing looks like */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div className="flex justify-center">
              <div data-reveal>
                <PhoneFrame
                  label="How a kitchen listing appears to customers: cover photo, name, rating, description, delivery details, menu and an Order now button"
                  width={306}
                >
                  <KitchenProfileScreen />
                </PhoneFrame>
              </div>
            </div>
            <div>
              <Eyebrow>Your shopfront</Eyebrow>
              <h2 className="mt-4 text-h2 text-ink">This is what a hungry person sees.</h2>
              <p className="mt-5 max-w-lg text-lead text-ink-2">
                Your photos, your story, your rating and your full menu on one screen, with an order
                button that sends requests straight to you in the app.
              </p>
              <p className="mt-5 max-w-lg leading-relaxed text-ink-2">
                Nothing sits between you and the customer. Potlly passes each order request to you and
                shows both of you where it stands, but never holds the money. You accept it, cook it,
                deliver it and get paid directly.
              </p>
              <div className="mt-8 rounded-card border border-line bg-shell p-6">
                <h3 className="font-headline text-[1rem] font-bold text-ink">
                  What you need to get started
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {checklist.map((c) => (
                    <li key={c} className="flex gap-2.5 text-[0.9375rem] text-ink-2">
                      <IconCheck className="mt-0.5 size-4 shrink-0 text-leaf" strokeWidth={2.4} />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Start / login */}
      <section id="start" className="scroll-mt-24 pb-24 sm:pb-28">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white shadow-[var(--shadow-card)] sm:rounded-[2.5rem]">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-14">
                <Eyebrow>Get started</Eyebrow>
                <h2 className="mt-4 text-h2 text-ink">Someone near you is hungry for your cooking.</h2>
                <p className="mt-4 max-w-md leading-relaxed text-ink-2">
                  {site.apps.ios ? (
                    <>
                      Kitchen accounts are created in the Potlly app, where you upload photos, build
                      your menu and set your delivery areas.{" "}
                      <a
                        href={site.apps.ios}
                        className="font-semibold text-ember-dark underline decoration-ember/30 underline-offset-4"
                      >
                        Download it on the App Store
                      </a>
                      , or tell us about your kitchen and we&rsquo;ll help you set up.
                    </>
                  ) : (
                    <>
                      Kitchen accounts are created in the Potlly app, where you upload photos, build
                      your menu and set your delivery areas. The app is not on the stores yet. Tell us
                      about your kitchen and we will get you set up as soon as it is.
                    </>
                  )}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={mailto} size="lg">
                    <IconMail className="size-5" />
                    Tell us about your kitchen
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="secondary" size="lg">
                    Ask a question
                  </ButtonLink>
                </div>
                <p className="mt-5 text-[0.9375rem] text-ink-2">
                  New to Potlly? Read our{" "}
                  <Link
                    href="/help"
                    className="font-semibold text-ember-dark underline decoration-ember/30 underline-offset-4"
                  >
                    kitchen guides
                  </Link>{" "}
                  on setting up, taking photos and handling orders.
                </p>
                <p className="mt-3 text-[0.9375rem] text-ink-2">
                  Run a restaurant with a team and a till?{" "}
                  <Link
                    href="/business"
                    className="font-semibold text-ember-dark underline decoration-ember/30 underline-offset-4"
                  >
                    Potlly for Business
                  </Link>{" "}
                  is built for you.
                </p>

                <div id="login" className="mt-10 scroll-mt-24 border-t border-line pt-7">
                  <h3 className="font-headline text-[1rem] font-bold text-ink">
                    Already have a kitchen account?
                  </h3>
                  <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-ink-2">
                    Sign in from the Potlly app to manage your profile, menu and photos. There is no
                    separate web login yet. If you cannot get in, email{" "}
                    <a
                      href={`mailto:${site.contact.support}`}
                      className="font-semibold text-ember-dark underline decoration-ember/30 underline-offset-4"
                    >
                      {site.contact.support}
                    </a>{" "}
                    and we will help.
                  </p>
                </div>
              </div>

              <div className="relative min-h-[18rem] lg:min-h-full">
                <Image
                  src="/food/story-kitchen.webp"
                  alt="A bright, clean Canadian community kitchen with commercial cooking equipment"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 36rem"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.85),rgba(255,255,255,0)_38%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.9),rgba(255,255,255,0)_22%)]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

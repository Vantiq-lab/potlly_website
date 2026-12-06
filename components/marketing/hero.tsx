import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { IconArrowRight } from "@/components/ui/icons";
import { site } from "@/constants/site";

/**
 * The opening line sells a feeling, not a feature. One big statement, one
 * sentence of texture, two actions, then three plates named after the moments
 * people miss them most.
 */
const moments = [
  {
    src: "/food/dish-egusi.webp",
    alt: "Egusi soup served with pounded yam and assorted meat",
    caption: "Like Mum makes it",
    offset: "sm:translate-y-10",
  },
  {
    src: "/food/hero-main.webp",
    alt: "A plate of smoky jollof rice with fried plantain, salad and grilled fish",
    caption: "Sunday, sorted",
    offset: "",
  },
  {
    src: "/food/dish-suya.webp",
    alt: "Skewers of spiced suya beef fresh off the grill",
    caption: "Friday with friends",
    offset: "sm:translate-y-10",
  },
];

export function Hero() {
  const appHref = site.apps.ios ?? "#app";

  return (
    <section className="relative isolate overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_50%_0%,#ffe9d2_0%,#fdf6ec_45%,#fdfaf5_75%)]"
      />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-ember-dark">
            Nigerian &amp; African home cooking, across Canada
          </p>

          <h1 className="mt-6 font-headline text-[clamp(3.25rem,1.6rem+7vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-ink">
            Taste home.
            <span className="block text-ink/45">Wherever you&rsquo;ve landed.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lead text-ink-2">
            Jollof with the smoky bottom. Egusi like your mum&rsquo;s. Suya with yaji that bites
            back. Cooked by Nigerian and African cooks near you, and brought to your door.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={site.webApp} size="lg">
              Order on the web
              <IconArrowRight className="size-[1.15rem]" />
            </ButtonLink>
            <ButtonLink href={appHref} variant="secondary" size="lg">
              Get the iPhone app
            </ButtonLink>
          </div>
        </div>

        {/* A swipeable rail on phones, a staggered row of three from sm up. */}
        <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 sm:mx-auto sm:mt-20 sm:grid sm:max-w-5xl sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {moments.map((m, i) => (
            <li key={m.src} className={`w-[78%] shrink-0 snap-start sm:w-auto ${m.offset}`}>
              <figure
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
                className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand shadow-[var(--shadow-lift)]"
              >
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  loading={i === 1 ? "eager" : "lazy"}
                  fetchPriority={i === 1 ? "high" : "auto"}
                  sizes="(max-width: 640px) 78vw, 21rem"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(25,20,16,0.72))]"
                />
                <figcaption className="absolute bottom-5 left-5 font-headline text-[1.25rem] font-bold tracking-[-0.02em] text-white">
                  {m.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

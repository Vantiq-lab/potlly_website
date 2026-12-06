import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { PhoneFrame } from "@/components/app-ui/phone-frame";
import { CustomerHomeScreen, FavoritesScreen } from "@/components/app-ui/screens";
import { IconArrowRight, IconClock, IconHeart, IconSearch } from "@/components/ui/icons";
import { site } from "@/constants/site";

/** Store badges become links when their platform URL is available. */
function StoreBadge({
  platform,
  href,
}: {
  platform: "ios" | "android";
  href: string | null;
}) {
  const label = platform === "ios" ? "App Store" : "Google Play";
  const inner = (
    <>
      <span className="grid size-8 shrink-0 place-items-center text-white/90">
        {platform === "ios" ? (
          <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
            <path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.9-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 3 2.3 1.2 0 1.6-.7 3.1-.7 1.4 0 1.8.7 3 .7 1.3 0 2.1-1.1 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7 0 0-2.5-1-2.6-3.7ZM14.2 5.9c.6-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2-.5 2.7-1.3Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
            <path d="M3.6 2.3a1 1 0 0 0-.4.9v17.6a1 1 0 0 0 .4.9l9.3-9.7L3.6 2.3Zm10.7 8.1 2.9-3-9.6-5.5c-.3-.2-.6-.2-.9-.1l7.6 8.6Zm0 3.2-7.6 8.6c.3.1.6.1.9-.1l9.6-5.5-2.9-3Zm1.2-1.3 3.3-1.9c.7-.4.7-1.4 0-1.8l-3.3-1.9-3.2 3.4 3.2 3.4Z" />
          </svg>
        )}
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[0.6875rem] uppercase tracking-[0.08em] text-white/50">
          {href ? "Download on" : "Coming soon to"}
        </span>
        <span className="block font-headline text-[1rem] font-bold text-white">{label}</span>
      </span>
    </>
  );

  if (!href) {
    return (
      <span className="inline-flex cursor-default items-center gap-3 rounded-2xl border border-white/15 bg-white/6 px-4 py-3 opacity-80">
        {inner}
      </span>
    );
  }
  return (
    <a
      href={href}
      aria-label={`Download Potlly on the ${label}`}
      className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 transition-colors hover:bg-white/18"
    >
      {inner}
    </a>
  );
}

const promises = [
  {
    Icon: IconSearch,
    title: "Find the dish you miss",
    body: "Search egusi, suya or ofada and see who cooks it near you.",
  },
  {
    Icon: IconHeart,
    title: "Keep your cooks close",
    body: "Save the kitchens that taste like home. They're there next time.",
  },
  {
    Icon: IconClock,
    title: "Follow it to your door",
    body: "From their pot to your table, every step in the app.",
  },
];

/**
 * The product on this page is Potlly itself, not the dishes on it. Two doors in
 * — the iPhone app and the web app — presented as equals, so every visitor has
 * one that works on the device in their hand.
 */
export function AppPromo() {
  const webHost = site.webApp.replace(/^https?:\/\//, "");

  return (
    <section id="app" aria-labelledby="app-heading" className="relative scroll-mt-24 py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-ember-dark">
            Get Potlly
          </p>
          <h2
            id="app-heading"
            className="mt-5 font-headline text-[clamp(2.5rem,1.4rem+4.6vw,5.25rem)] font-bold leading-[1] tracking-[-0.04em] text-ink"
          >
            Home is one tap away.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lead text-ink-2">
            Potlly finds the cooks near you who make the food you miss. On your phone or in your
            browser, whichever is closer.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-5">
          {/* Door one: the iPhone app */}
          <div
            data-reveal
            className="relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#2a1f17,#12100e_65%)] px-7 pt-10 text-white sm:px-12 sm:pt-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[26rem] rounded-full bg-ember/22 blur-[100px]"
            />
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.18em] text-amber">
              On your phone
            </p>
            <h3 className="mt-3 font-headline text-[clamp(1.75rem,1.3rem+1.6vw,2.625rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              Potlly for iPhone.
            </h3>
            <p className="mt-3 max-w-sm text-[1rem] leading-relaxed text-white/65">
              Home food in your pocket, wherever the day takes you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <StoreBadge platform="ios" href={site.apps.ios} />
              <StoreBadge platform="android" href={site.apps.android} />
            </div>

            <div className="relative mt-12 flex justify-center gap-5 sm:gap-7">
              <div className="hidden translate-y-10 sm:block">
                <PhoneFrame
                  label="The Favorites screen in the Potlly app, showing saved dishes and kitchens"
                  width={210}
                  className="rotate-[-4deg]"
                >
                  <FavoritesScreen />
                </PhoneFrame>
              </div>
              <div className="-mb-24 sm:-mb-20">
                <PhoneFrame
                  label="The Potlly app home screen, showing cooks and dishes near you"
                  width={248}
                  className="rotate-[2deg]"
                >
                  <CustomerHomeScreen />
                </PhoneFrame>
              </div>
            </div>
          </div>

          {/* Door two: the web app */}
          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#fff2e8,#ffe4cf)] px-7 py-10 sm:px-12 sm:py-12"
          >
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.18em] text-ember-dark">
              In your browser
            </p>
            <h3 className="mt-3 font-headline text-[clamp(1.75rem,1.3rem+1.6vw,2.625rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              Nothing to download.
            </h3>
            <p className="mt-3 max-w-sm text-[1rem] leading-relaxed text-ink-2">
              Open Potlly on any laptop or phone and order in a few taps. Same cooks, same app,
              right in your browser.
            </p>

            {/* A browser address bar, so the URL itself is the visual. */}
            <div aria-hidden="true" className="my-12 flex flex-1 items-center justify-center lg:my-0">
              <div className="w-full max-w-sm rounded-[1.25rem] border border-ember-tint bg-white p-3 shadow-[var(--shadow-lift)]">
                <div className="flex items-center gap-1.5 px-1 pb-3">
                  <span className="size-2.5 rounded-full bg-line-strong" />
                  <span className="size-2.5 rounded-full bg-line-strong" />
                  <span className="size-2.5 rounded-full bg-line-strong" />
                </div>
                <div className="flex items-center gap-2.5 rounded-full bg-shell px-4 py-3">
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth={2.2}>
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                  <span className="truncate font-headline text-[clamp(1.125rem,0.95rem+0.8vw,1.5rem)] font-bold tracking-[-0.02em] text-ink">
                    {webHost}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <ButtonLink href={site.webApp} size="lg">
                Order on the web
                <IconArrowRight className="size-[1.15rem]" />
              </ButtonLink>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-10">
          {promises.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ember-soft text-ember ring-1 ring-inset ring-ember-tint">
                <p.Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-headline text-[1.0625rem] font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

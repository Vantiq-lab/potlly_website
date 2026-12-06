import { Container } from "@/components/ui/layout";

/**
 * The emotional turn of the page. No product, no prices: just the things people
 * miss, one line at a time, landing on the one promise Potlly can keep.
 */
const memories = [
  "The smell of stew on a Sunday morning.",
  "Party jollof, fought over at every owambe.",
  "An aunty insisting you take one more plate.",
  "Food that tastes like someone loves you.",
];

export function Manifesto() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-charcoal py-24 text-white sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/20 blur-[140px]"
      />
      <Container>
        <div className="mx-auto max-w-4xl">
          <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-amber">
            You packed everything you could.
          </p>
          <h2
            id="story-heading"
            className="mt-6 font-headline text-[clamp(2.5rem,1.4rem+4.6vw,5.25rem)] font-bold leading-[1] tracking-[-0.04em]"
          >
            Some things don&rsquo;t fit in a suitcase.
          </h2>

          <ul className="mt-14 flex flex-col gap-4 sm:mt-20 sm:gap-6">
            {memories.map((line, i) => (
              <li
                key={line}
                data-reveal
                style={{ "--reveal-delay": `${i * 140}ms` } as React.CSSProperties}
                className="font-headline text-[clamp(1.5rem,1.1rem+1.8vw,2.625rem)] font-bold leading-[1.15] tracking-[-0.025em] text-white/45"
              >
                {line}
              </li>
            ))}
          </ul>

          <p
            data-reveal
            className="mt-16 max-w-2xl text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-[1.45] text-white/80 sm:mt-24"
          >
            Potlly can&rsquo;t fly you home tonight.{" "}
            <span className="font-semibold text-white">
              But a cook a few streets away can bring home to your table.
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}

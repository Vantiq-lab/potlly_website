import { Container, Eyebrow } from "@/components/ui/layout";
import { StarRow } from "@/components/ui/rating";
import { IconShield } from "@/components/ui/icons";
import { reviews } from "@/constants/content";

/**
 * Trust, told as feeling. One review is set large because it says the whole
 * page in a sentence; the rest follow at reading size. Reviews are anonymous by
 * design, so there are no avatars, names or "verified buyer" flourishes.
 */
export function Reviews() {
  const featured = reviews.find((r) => r.id === "r2") ?? reviews[0];
  const rest = reviews.filter((r) => r.id !== featured.id);
  // The first sentence carries the feeling, so it is set large; the rest follows at reading size.
  const split = featured.body.indexOf(". ");
  const headline = split === -1 ? featured.body : featured.body.slice(0, split + 1);
  const remainder = split === -1 ? "" : featured.body.slice(split + 2);

  return (
    <section id="reviews" className="relative scroll-mt-24 bg-shell py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>In their words</Eyebrow>
          <figure className="mt-8">
            <blockquote>
              <p className="font-headline text-[clamp(1.75rem,1.1rem+2.8vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.035em] text-ink">
                &ldquo;{headline}{remainder ? "" : "\u201d"}
              </p>
              {remainder ? (
                <p className="mx-auto mt-5 max-w-xl text-lead text-ink-2">{remainder}&rdquo;</p>
              ) : null}
            </blockquote>
            <figcaption className="mt-7 text-[0.9375rem] text-ink-3">
              Anonymous review of <span className="font-semibold text-ink">{featured.dish}</span>{" "}
              from {featured.kitchen}
            </figcaption>
          </figure>
        </div>

        <ul className="mt-16 columns-1 gap-4 sm:mt-20 md:columns-2 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid">
          {rest.map((r, i) => (
            <li
              key={r.id}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
              className="rounded-card border border-line bg-white p-6 shadow-[var(--shadow-sm)]"
            >
              <StarRow value={r.rating} />
              <blockquote className="mt-3.5 text-[0.9375rem] leading-relaxed text-ink-2">
                &ldquo;{r.body}&rdquo;
              </blockquote>
              <footer className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-3.5 text-[0.8125rem]">
                <span className="font-semibold text-ink">{r.dish}</span>
                <span className="text-ink-3">·</span>
                <span className="text-ink-3">{r.kitchen}</span>
                <span className="text-ink-3">·</span>
                <span className="text-ink-3">{r.when}</span>
              </footer>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 flex max-w-2xl justify-center gap-2.5 text-center text-[0.8125rem] leading-relaxed text-ink-3">
          <IconShield className="mt-0.5 size-4 shrink-0" />
          <span>
            Every review is anonymous. Sample reviews shown. Potlly does not take, process or
            deliver orders; ratings describe experiences people had with a kitchen, not a guarantee
            from us.
          </span>
        </p>
      </Container>
    </section>
  );
}

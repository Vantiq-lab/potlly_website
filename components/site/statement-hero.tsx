import type { ReactNode } from "react";
import { Container } from "@/components/ui/layout";

/**
 * A large, centred opening statement for the story-led pages (home, about,
 * become a kitchen): a short line in ink, an optional answer in muted ink, one
 * sentence of texture, then the actions.
 */
export function StatementHero({
  eyebrow,
  title,
  answer,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Muted second line that answers or completes the title. */
  answer?: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_50%_0%,#ffe9d2_0%,#fdf6ec_45%,#fdfaf5_75%)]"
      />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-ember-dark">
            {eyebrow}
          </p>
          <h1 className="mt-6 font-headline text-[clamp(2.75rem,1.4rem+5.2vw,5.75rem)] font-bold leading-[0.97] tracking-[-0.045em] text-ink">
            {title}
            {answer ? <span className="block text-ink/45">{answer}</span> : null}
          </h1>
          {lead ? <p className="mx-auto mt-8 max-w-2xl text-lead text-ink-2">{lead}</p> : null}
          {children ? <div className="mt-9 flex flex-col items-center">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

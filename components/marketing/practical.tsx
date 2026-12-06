import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { IconArrowRight, IconClock, IconTag, IconUsers, IconWallet } from "@/components/ui/icons";

/**
 * Everything a reader needs to say yes, said once and kept short. The feeling
 * sold them; this section removes the last doubts. Full detail lives on
 * /how-it-works.
 */
const steps = [
  { n: "1", title: "Find it", body: "Search the dish you miss. See who cooks it near you." },
  { n: "2", title: "Order it", body: "Order in the app, now or for later. The cook confirms." },
  { n: "3", title: "Feel at home", body: "Follow it from their pot to your door, then dig in." },
];

const facts = [
  { Icon: IconTag, title: "No markup", body: "The cook's price is the price. No service fee on top." },
  { Icon: IconWallet, title: "Pay the cook directly", body: "Interac e-Transfer or cash. No card to enter." },
  { Icon: IconUsers, title: "Browse free", body: "No account until you're ready to order." },
  { Icon: IconClock, title: "Follow it live", body: "From accepted to preparing to at your door." },
];

export function Practical() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="practical-heading"
      className="relative scroll-mt-24 bg-shell py-24 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-ember-dark">
              The practical bits
            </p>
            <h2 id="practical-heading" className="mt-4 text-h2 text-ink">
              As easy as ordering from someone you know.
            </h2>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-ember-dark hover:text-ember-deep"
          >
            How Potlly works
            <IconArrowRight className="size-4" />
          </Link>
        </div>

        <ol className="mt-12 grid gap-8 border-t border-line-strong pt-10 md:grid-cols-3 md:gap-10">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="font-headline text-[3rem] font-bold leading-none tracking-[-0.04em] text-ember-dark/25">
                {s.n}
              </span>
              <h3 className="mt-3 font-headline text-h3 text-ink">{s.title}</h3>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.title} className="rounded-card border border-line bg-white p-5 shadow-[var(--shadow-xs)]">
              <f.Icon className="size-5 text-ember" />
              <p className="mt-3 font-headline text-[1rem] font-bold text-ink">{f.title}</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-3">{f.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

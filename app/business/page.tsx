import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/page-hero";
import { BrowserFrame } from "@/components/site/browser-frame";
import { BusinessWaitlistForm } from "@/components/site/business-waitlist-form";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/layout";
import {
  IconArrowRight,
  IconBox,
  IconChart,
  IconCheck,
  IconMenuList,
  IconPin,
  IconPot,
  IconTag,
  IconUsers,
  IconWallet,
} from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "Potlly for Business",
  description:
    "Potlly for Business helps restaurants and established food businesses run orders, payments, inventory, staff and reports in one place. Join the waitlist.",
  path: "/business",
  absoluteTitle: true,
});

const problems = [
  "A basic till that only knows what was sold",
  "Stock counted in notebooks and spreadsheets",
  "No clear view of what each dish really costs to make",
  "Shared devices with no record of who did what",
  "Owners who cannot see how the day is going when they are away",
];

const features = [
  {
    Icon: IconWallet,
    title: "Orders and payments",
    body: "Take orders at the counter on a mobile point of sale, then follow every order, payment and refund from your dashboard.",
  },
  {
    Icon: IconMenuList,
    title: "Menu and products",
    body: "Organize products into categories, set prices and add modifiers like sizes and extras.",
  },
  {
    Icon: IconBox,
    title: "Inventory",
    body: "Track stock levels and movements, get low-stock warnings, run counts, and track at the ingredient level.",
  },
  {
    Icon: IconPot,
    title: "Recipes and food costing",
    body: "Attach ingredients to each recipe to see the cost of a portion and the margin on every dish.",
  },
  {
    Icon: IconTag,
    title: "Suppliers and purchasing",
    body: "Keep your suppliers in one place, raise purchase orders and record what you receive.",
  },
  {
    Icon: IconUsers,
    title: "Team and permissions",
    body: "Give each person their own account and a role, so you know who did what and who can see what.",
  },
  {
    Icon: IconChart,
    title: "Reports",
    body: "Sales, products, staff, payments, tax, profit, inventory and purchasing reports, so you can see how the business is really doing.",
  },
  {
    Icon: IconPin,
    title: "More than one location",
    body: "Switch between branches, see each one's numbers, and compare locations side by side.",
  },
];

const audiences = [
  "Independent restaurants and eateries",
  "Quick-service restaurants",
  "Commercial and central kitchens",
  "Bakeries",
  "Catering companies",
  "Restaurant groups with several locations",
];

const faqs = [
  [
    "Is Potlly for Business available now?",
    "Not yet. We are building it, and the waitlist is how you hear when it opens.",
  ],
  [
    "How much will it cost?",
    "Potlly for Business will be a subscription, with no commission on your sales. We will share pricing before launch.",
  ],
  [
    "Is this the same as listing my kitchen on Potlly?",
    "No. Potlly is for home cooks and food entrepreneurs: list your kitchen free and take orders from people nearby. Potlly for Business is a separate product, with its own business account, for restaurants and established food businesses that need a point of sale, inventory, staff accounts and reports.",
  ],
  [
    "Where will it launch?",
    "We are starting in Canada.",
  ],
] as const;

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="Potlly for Business · Coming soon"
        title="Run your restaurant. Own your numbers."
        lead="Potlly for Business helps restaurants and established food businesses manage everything from taking orders and processing payments to monitoring inventory, managing employees and understanding how the business is performing."
        aside={
          <BrowserFrame
            src="/business/dashboard-reports.webp"
            alt="The Potlly for Business dashboard on its Reports page: net sales, order count, average order and total collected for the last 30 days, above a day-by-day sales table"
            width={1800}
            height={975}
            sizes="(min-width: 1024px) 40rem, 100vw"
            priority
            caption="Preview of the dashboard, shown with sample data."
          />
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#waitlist" size="lg">
            Join the waitlist
            <IconArrowRight className="size-[1.15rem]" />
          </ButtonLink>
          <ButtonLink href="#features" variant="secondary" size="lg">
            See what&rsquo;s included
          </ButtonLink>
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium text-ink-2">
          {["No commission on your sales", "One system for the whole kitchen", "Starting in Canada"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <IconCheck className="size-4 text-leaf" strokeWidth={2.4} />
              {t}
            </span>
          ))}
        </p>
      </PageHero>

      {/* The problem */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
            <div>
              <Eyebrow>Why it exists</Eyebrow>
              <h2 className="mt-4 text-h2 text-ink">Too many restaurants run on disconnected tools.</h2>
              <p className="mt-5 max-w-lg text-lead text-ink-2">
                Potlly for Business brings the day-to-day of a restaurant into one connected system, so
                you can see what is happening in the kitchen and in the books.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {problems.map((p) => (
                <li
                  key={p}
                  className="rounded-card border border-line bg-white px-5 py-4 text-[0.9375rem] font-medium text-ink-2 shadow-[var(--shadow-xs)]"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24 bg-shell py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>What we&rsquo;re building</Eyebrow>
            <h2 className="mt-4 text-h2 text-ink">Everything behind the counter, in one place.</h2>
            <p className="mt-5 text-lead text-ink-2">
              A web dashboard for owners and managers, and a mobile point of sale for the people serving
              customers.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ Icon, title, body }) => (
              <li
                key={title}
                data-reveal
                className="rounded-card border border-line bg-white p-6 shadow-[var(--shadow-sm)]"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-ember-soft text-ember ring-1 ring-inset ring-ember-tint">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-headline text-[1.0625rem] font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Who it's for */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Eyebrow>Who it&rsquo;s for</Eyebrow>
              <h2 className="mt-4 text-h2 text-ink">Built for restaurants and the teams behind them.</h2>
              <p className="mt-5 max-w-lg text-lead text-ink-2">
                Potlly for Business is made for organized food businesses: a counter, a team, stock to
                track and numbers to answer for.
              </p>
              <p className="mt-5 max-w-lg leading-relaxed text-ink-2">
                Cooking from home or just starting out?{" "}
                <Link
                  href="/become-a-kitchen"
                  className="font-semibold text-ember-dark underline decoration-ember/30 underline-offset-4"
                >
                  Potlly is built for you
                </Link>
                : list your kitchen free, with no commission.
              </p>
            </div>
            <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {audiences.map((a) => (
                <li key={a} className="flex gap-3 text-[0.9375rem] font-medium text-ink">
                  <IconCheck className="mt-0.5 size-4 shrink-0 text-leaf" strokeWidth={2.4} />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="relative isolate scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_12%_0%,#ffe9d2_0%,#fdf6ec_42%,#fdfaf5_76%)]"
        />
        <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />
        <Container className="grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,30rem)] lg:gap-24">
          <div className="max-w-xl">
            <Eyebrow>Waitlist</Eyebrow>
            <h2 className="mt-4 text-h2 text-ink">Be first to know when it opens.</h2>
            <p className="mt-5 text-lead text-ink-2">
              Potlly for Business is pre-launch. Join the waitlist and we will let you know when it is
              ready.
            </p>
            <ul className="mt-8 flex flex-col gap-3 text-[0.9375rem] font-medium text-ink-2">
              {["A subscription, with no commission on your sales", "Tell us about your business so we build the right things"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <IconCheck className="size-4 shrink-0 text-leaf" strokeWidth={2.4} />
                  {t}
                </li>
              ))}
            </ul>
            <BrowserFrame
              src="/business/dashboard-recipes.webp"
              alt="The Recipes and food cost page of the Potlly for Business dashboard: average food cost, dishes over target, and each dish with its price, ingredient cost, food cost percentage and gross profit"
              width={1800}
              height={975}
              sizes="(min-width: 1024px) 36rem, 0px"
              caption="Food cost for every dish, shown with sample data."
              className="mt-10 hidden lg:block"
            />
          </div>
          <div className="w-full lg:justify-self-end">
            <BusinessWaitlistForm />
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section className="bg-shell py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-4 text-h2 text-ink">Questions people ask first</h2>
          </div>
          <dl className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
            {faqs.map(([q, a]) => (
              <div key={q} className="rounded-card border border-line bg-white p-6 shadow-[var(--shadow-sm)]">
                <dt className="font-headline text-[1.0625rem] font-bold text-ink">{q}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}

import Image from "next/image";
import { Container } from "@/components/ui/layout";

/**
 * Four people, four moments. Each card speaks to one of the audiences Potlly
 * serves in their own situation, so a reader recognises themselves before they
 * read a single feature.
 */
const moments = [
  {
    who: "First semester",
    title: "Exam week. Third night of noodles.",
    body: "You deserve a proper plate. Fried rice and chicken from a cook near campus, like someone back home is still looking after you.",
    image: "/food/dish-fried-rice.webp",
    alt: "Fried rice with chicken, sweet corn, carrots and green peas",
  },
  {
    who: "First winter",
    title: "Minus twenty outside. Ayamase inside.",
    body: "New city, new cold, nobody to call yet. Find something hot and familiar in your first week, not your first year.",
    image: "/food/dish-ofada.webp",
    alt: "Ofada rice with spicy assorted-meat stew",
  },
  {
    who: "Sunday, with family",
    title: "Owambe-size trays. No 6 a.m. start.",
    body: "Party jollof, peppered chicken and plantain for the whole house, made the way you remember, so the kids grow up knowing it too.",
    image: "/food/story-table.webp",
    alt: "Trays of jollof rice, grilled chicken and fried plantain being packed for a gathering",
  },
  {
    who: "Bring a friend",
    title: "They keep asking about jollof. Show them.",
    body: "Your friends and coworkers have heard the stories. Let them taste it the right way, from the people who grew up eating it.",
    image: "/food/dish-puff-puff.webp",
    alt: "A bowl of golden puff-puff",
  },
];

export function Moments() {
  return (
    <section
      id="moments"
      aria-labelledby="moments-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="moments-heading"
            className="font-headline text-[clamp(2.25rem,1.3rem+4vw,4.5rem)] font-bold leading-[1] tracking-[-0.04em] text-ink"
          >
            For every kind of hungry.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lead text-ink-2">
            However you came to Canada, and whoever you&rsquo;re feeding, there&rsquo;s a plate
            of home with your name on it.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-2 md:gap-5">
          {moments.map((m, i) => (
            <li
              key={m.who}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 120}ms` } as React.CSSProperties}
              className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-charcoal p-7 text-white shadow-[var(--shadow-lift)] sm:aspect-[5/4] sm:p-10 md:aspect-[4/5] lg:aspect-[5/4]"
            >
              <Image
                src={m.image}
                alt={m.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 92vw, 38rem"
                className="-z-10 object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,15,11,0)_15%,rgba(20,15,11,0.62)_50%,rgba(20,15,11,0.94))]"
              />
              <p className="text-[0.75rem] font-bold uppercase tracking-[0.18em] text-amber">
                {m.who}
              </p>
              <h3 className="mt-3 max-w-md font-headline text-[clamp(1.6rem,1.2rem+1.4vw,2.375rem)] font-bold leading-[1.05] tracking-[-0.03em]">
                {m.title}
              </h3>
              <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-white/75 sm:text-[1rem]">
                {m.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

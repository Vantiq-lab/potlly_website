import Image from "next/image";
import { Container, Eyebrow } from "@/components/ui/layout";

/**
 * The human middle of the page: the people behind the food. Photography and
 * story carry it; the practical promises live in the Practical section.
 */
export function Community() {
  return (
    <section id="community" className="relative scroll-mt-24 overflow-hidden bg-shell py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
          <div className="max-w-xl">
            <Eyebrow>The cooks</Eyebrow>
            <h2 className="mt-4 font-headline text-[clamp(2.25rem,1.3rem+3.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.04em] text-ink">
              Made by someone. Not something.
            </h2>
            <p className="mt-6 text-lead text-ink-2">
              Every plate on Potlly comes from a real person&rsquo;s kitchen. An aunty who learned
              from her grandmother. A mum who cooks for the whole street at Christmas. They cook
              the way they were taught, because they know exactly who they&rsquo;re cooking for.
            </p>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-2">
              Most of them started the same way: cooking for family, then for friends, then for a
              WhatsApp group that got too big to manage. Potlly gives that cooking a front door,
              so the people missing home can find it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="flex flex-col gap-3 pt-8 sm:gap-4">
              <Photo
                src="/food/story-hands.webp"
                alt="A cook chopping fresh peppers, onions and greens"
                ratio="aspect-[4/5]"
              />
              <Photo
                src="/food/dish-moi-moi.webp"
                alt="Moi moi served with fish and boiled egg"
                ratio="aspect-square"
              />
            </div>
            <div className="flex flex-col gap-3 sm:gap-4">
              <Photo
                src="/food/dish-efo-riro.webp"
                alt="Efo riro with fried mackerel and cow skin"
                ratio="aspect-square"
              />
              <Photo
                src="/food/story-kitchen.webp"
                alt="A bright, clean Canadian community kitchen with commercial cooking equipment"
                ratio="aspect-[4/5]"
              />
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
}

function Photo({
  src,
  alt,
  ratio,
  caption,
}: {
  src: string;
  alt: string;
  ratio: string;
  caption?: string;
}) {
  return (
    <figure
      data-reveal
      className={`relative ${ratio} overflow-hidden rounded-card bg-sand shadow-[var(--shadow-sm)]`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 17rem"
        className="object-cover"
      />
      {caption ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent,rgba(25,20,16,0.65))]"
          />
          <figcaption className="absolute bottom-3 left-3.5 text-[0.8125rem] font-semibold text-white">
            {caption}
          </figcaption>
        </>
      ) : null}
    </figure>
  );
}

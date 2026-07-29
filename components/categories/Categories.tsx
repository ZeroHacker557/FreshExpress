import Image from "next/image";
import type { ComponentType } from "react";
import type { Dict } from "@/content/i18n";
import { CATEGORY_IMAGES } from "@/content/assets";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Carrot, Herb, Lemon, Milk, Non, Pepper } from "@/components/ui/Produce";
import { cn } from "@/lib/cn";

type TileProps = {
  title: string;
  note: string;
  src: string;
  className: string;
  sizes: string;
  Icon: ComponentType<{ className?: string }>;
  index: number;
};

function Tile({ title, note, src, className, sizes, Icon, index }: TileProps) {
  return (
    <Reveal index={index} className={cn(className, "h-full")}>
      <article className="group relative h-full overflow-hidden rounded-tile bg-green-deep">
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-(--ease-brand) group-hover:scale-[1.04]"
        />
        {/* Readability gradient for the title/note, not a colour treatment —
            the photography is real and needs none. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
        />

        {/* A plate behind the mark so the green illustration reads against
            any photo, light or dark. Hidden on mobile: the tiles are too
            small there for a 56px badge not to look like clutter. */}
        <span className="absolute top-4 right-4 hidden size-14 place-items-center rounded-2xl bg-cream/92 shadow-[0_12px_24px_-10px_rgb(7_59_34/0.6)] backdrop-blur-sm transition-transform duration-500 ease-(--ease-brand) group-hover:-translate-y-1 sm:grid">
          <Icon className="size-9" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.02em] text-cream">
            {title}
          </h3>
          <p className="mt-1 translate-y-1 text-[0.8125rem] text-cream/0 transition-[color,transform] duration-300 ease-(--ease-brand) group-hover:translate-y-0 group-hover:text-cream/75">
            {note}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export function Categories({ d }: { d: Dict }) {
  const c = d.categories.items;

  const tiles = [
    {
      ...c.produce,
      src: CATEGORY_IMAGES.produce,
      Icon: Pepper,
      className: "lg:col-span-5 lg:row-span-2",
      sizes: "(max-width: 1024px) 100vw, 40vw",
    },
    {
      ...c.meat,
      src: CATEGORY_IMAGES.meat,
      Icon: Herb,
      className: "lg:col-span-7",
      sizes: "(max-width: 1024px) 100vw, 55vw",
    },
    {
      ...c.dairy,
      src: CATEGORY_IMAGES.dairy,
      Icon: Milk,
      className: "lg:col-span-4",
      sizes: "(max-width: 1024px) 100vw, 32vw",
    },
    {
      ...c.bakery,
      src: CATEGORY_IMAGES.bakery,
      Icon: Non,
      className: "lg:col-span-3",
      sizes: "(max-width: 1024px) 100vw, 25vw",
    },
    {
      ...c.drinks,
      src: CATEGORY_IMAGES.drinks,
      Icon: Lemon,
      className: "lg:col-span-6",
      sizes: "(max-width: 1024px) 100vw, 48vw",
    },
    {
      ...c.home,
      src: CATEGORY_IMAGES.home,
      Icon: Carrot,
      className: "lg:col-span-6",
      sizes: "(max-width: 1024px) 100vw, 48vw",
    },
  ];

  return (
    <Section id="categories" tone="cream">
      <div className="container-page">
        <SectionHeader
          eyebrow={d.categories.eyebrow}
          title={d.categories.title}
          sub={d.categories.sub}
        />

        <div
          className={cn(
            "mt-10 grid",
            "grid-cols-2 auto-rows-[8.5rem] gap-3 sm:auto-rows-[10rem] sm:gap-4 lg:grid-cols-12 lg:auto-rows-[9.5rem]",
          )}
        >
          {tiles.map((t, i) => (
            <Tile key={t.title} {...t} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}

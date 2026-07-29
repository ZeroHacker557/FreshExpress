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
      className: "col-span-2 row-span-2 lg:col-span-6",
      sizes: "(max-width: 1024px) 100vw, 50vw",
    },
    {
      ...c.meat,
      src: CATEGORY_IMAGES.meat,
      Icon: Herb,
      className: "col-span-2 lg:col-span-6 lg:row-span-1",
      sizes: "(max-width: 1024px) 100vw, 50vw",
    },
    {
      ...c.dairy,
      src: CATEGORY_IMAGES.dairy,
      Icon: Milk,
      className: "col-span-1 lg:col-span-3",
      sizes: "(max-width: 1024px) 50vw, 25vw",
    },
    {
      ...c.bakery,
      src: CATEGORY_IMAGES.bakery,
      Icon: Non,
      className: "col-span-1 lg:col-span-3",
      sizes: "(max-width: 1024px) 50vw, 25vw",
    },
    {
      ...c.drinks,
      src: CATEGORY_IMAGES.drinks,
      Icon: Lemon,
      className: "col-span-2 lg:col-span-6",
      sizes: "(max-width: 1024px) 100vw, 48vw",
    },
    {
      ...c.home,
      src: CATEGORY_IMAGES.home,
      Icon: Carrot,
      className: "col-span-2 lg:col-span-6",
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
            "grid-cols-2 auto-rows-[8.5rem] gap-3 sm:auto-rows-[10rem] sm:gap-4 lg:grid-cols-12 lg:auto-rows-[13.5rem]",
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

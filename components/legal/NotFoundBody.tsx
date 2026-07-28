import { Button } from "@/components/ui/Button";
import { Herb, Lemon, Tomato } from "@/components/ui/Produce";
import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";

/** Branded 404, shared by the locale-level and the global not-found routes. */
export function NotFoundBody({ d, locale }: { d: Dict; locale: Locale }) {
  return (
    <section className="grain relative flex min-h-[80vh] items-center overflow-hidden py-section">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Tomato
          className="floaty absolute top-[18%] left-[8%] size-16 opacity-70"
          style={{ animationDelay: "-1.2s" }}
        />
        <Herb
          className="floaty absolute right-[12%] bottom-[22%] size-14 opacity-60"
          style={{ animationDelay: "-3.1s" }}
        />
        <Lemon
          className="floaty absolute top-[26%] right-[18%] size-12 opacity-60"
          style={{ animationDelay: "-2.2s" }}
        />
      </div>

      <div className="container-page relative">
        <p className="font-display text-[clamp(5rem,18vw,12rem)] leading-none font-semibold tracking-[-0.05em] text-green/20">
          404
        </p>
        <h1 className="text-d3 mt-4">{d.notFound.title}</h1>
        <p className="text-lead mt-4 max-w-[48ch] text-muted">{d.notFound.sub}</p>
        <Button href={`/${locale}`} size="lg" className="mt-9">
          {d.notFound.cta}
        </Button>
      </div>
    </section>
  );
}

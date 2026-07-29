import { Reveal } from "@/components/ui/Reveal";
import { Token, isToken } from "@/components/ui/Token";

export type ContentBlock = {
  heading: string;
  body: string[];
};

/**
 * Shared shell for the standalone footer pages (about, FAQ, delivery,
 * payment). Any body line that is still a `{{TOKEN}}` renders as a marked
 * placeholder chip rather than quietly shipping an invented fact.
 */
export function ContentPage({
  title,
  intro,
  blocks,
}: {
  title: string;
  intro: string;
  blocks: ContentBlock[];
}) {
  return (
    <article className="grain pt-40 pb-section lg:pt-46 lg:pb-section-lg">
      <div className="container-page max-w-3xl">
        <Reveal>
          <h1 className="text-d2">{title}</h1>
        </Reveal>

        <Reveal index={1}>
          <p className="text-lead mt-5 text-muted">{intro}</p>
        </Reveal>

        <div className="mt-12 space-y-10">
          {blocks.map((block, i) => (
            <Reveal key={block.heading} index={2 + i}>
              <section>
                <h2 className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.02em]">
                  {block.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {block.body.map((line) => (
                    <p
                      key={line}
                      className="text-[0.9375rem] leading-relaxed text-muted"
                    >
                      {isToken(line) ? <Token value={line} /> : line}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}

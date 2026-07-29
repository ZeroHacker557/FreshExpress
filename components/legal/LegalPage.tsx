import { Reveal } from "@/components/ui/Reveal";
import { Token } from "@/components/ui/Token";

/**
 * Shared shell for the legal routes. The bodies are placeholders on purpose —
 * a privacy policy and a public offer must be written by a legal adviser, not
 * generated.
 */
export function LegalPage({
  title,
  updatedLabel,
  body,
}: {
  title: string;
  updatedLabel: string;
  body: string;
}) {
  const [token, ...rest] = body.split(" — ");

  return (
    <article className="grain pt-40 pb-section lg:pt-46 lg:pb-section-lg">
      <div className="container-page max-w-3xl">
        <Reveal>
          <h1 className="text-d2">{title}</h1>
        </Reveal>
        <Reveal index={1}>
          <p className="mt-5 text-[0.875rem] text-muted">
            {updatedLabel}: <Token value="{{SANA}}" />
          </p>
        </Reveal>
        <Reveal index={2}>
          <div className="mt-10 rounded-card border border-dashed border-hairline p-8">
            <p className="text-[0.9375rem] leading-relaxed text-muted">
              <Token value={token} /> {rest.length ? `— ${rest.join(" — ")}` : null}
            </p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

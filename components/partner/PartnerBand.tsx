import Image from "next/image";
import type { Dict } from "@/content/i18n";
import { COURIER_IMAGE } from "@/content/assets";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Courier recruitment band. The call to action is the app itself. */
export function PartnerBand({ d, qrSvg }: { d: Dict; qrSvg: string }) {
  return (
    <section
      id="partner"
      className="scroll-mt-32 bg-surface py-section lg:py-section-lg"
    >
      <div className="container-page">
        <Reveal>
          <article className="group relative flex min-h-[19rem] flex-col justify-end rounded-card-lg bg-green-ink p-7 lg:min-h-[22rem] lg:p-12">
            {/* Clipping lives on this layer, not on the article: the article
                must not clip the download button's QR popover. */}
            <div
              aria-hidden
              className="absolute inset-0 overflow-hidden rounded-card-lg"
            >
              <Image
                src={COURIER_IMAGE}
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="duotone object-cover opacity-45 transition-transform duration-500 ease-(--ease-brand) group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-ink via-green-ink/75 to-green-ink/25 lg:bg-gradient-to-r" />
            </div>

            <div className="relative max-w-xl">
              <Eyebrow tone="lime">{d.partner.courier.eyebrow}</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-semibold tracking-[-0.03em] text-cream">
                {d.partner.courier.title}
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-relaxed text-cream/70">
                {d.partner.courier.text}
              </p>
              <DownloadButton
                label={d.common.download}
                qrSvg={qrSvg}
                qrTitle={d.hero.qrTitle}
                qrHint={d.hero.qrHint}
                variant="lime"
                className="mt-8"
              />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

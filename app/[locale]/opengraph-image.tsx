import { ImageResponse } from "next/og";
import { getDict } from "@/content/i18n";

export const alt = "Fresh Express";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated OG card. Uses the brand palette so shared links look on-brand. */
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = getDict(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0B5A34",
          color: "#FBF9F4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: "#14A05A",
            opacity: 0.55,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "#C6F24E",
            }}
          />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
            Fresh Express
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
              maxWidth: 900,
            }}
          >
            {`${d.hero.h1a} ${d.hero.h1b}`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              opacity: 0.72,
              maxWidth: 820,
              lineHeight: 1.35,
            }}
          >
            {d.meta.description.slice(0, 120)}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24, opacity: 0.8 }}>
          <div
            style={{
              display: "flex",
              padding: "12px 24px",
              borderRadius: 999,
              background: "#C6F24E",
              color: "#073B22",
              fontWeight: 600,
            }}
          >
            App Store
          </div>
          <div
            style={{
              display: "flex",
              padding: "12px 24px",
              borderRadius: 999,
              border: "1px solid rgba(251,249,244,0.35)",
            }}
          >
            Google Play
          </div>
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * Favicon, generated from the brand mark so the site ships with a real icon
 * before the logo files arrive. Replace with the official mark
 * ({{LOGO_PATH}}) by dropping an `icon.svg` next to this file.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E7A45",
          borderRadius: 8,
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            background: "#FBF9F4",
            borderRadius: "100% 0 100% 0",
          }}
        />
      </div>
    ),
    size,
  );
}

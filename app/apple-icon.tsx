import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon. Replace once the official mark exists. */
export default function AppleIcon() {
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
        }}
      >
        <div
          style={{
            width: 104,
            height: 104,
            background: "#FBF9F4",
            borderRadius: "100% 0 100% 0",
          }}
        />
      </div>
    ),
    size,
  );
}

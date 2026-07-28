import QRCode from "qrcode";

/**
 * Renders the download QR as an inline SVG string at build time.
 * Server-only: the `qrcode` package never reaches the client bundle.
 */
export async function getQrSvg(text: string): Promise<string> {
  return QRCode.toString(text, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#0E1B14", light: "#00000000" },
  });
}

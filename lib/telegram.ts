/**
 * Telegram notification transport.
 *
 * SERVER ONLY. The bot token lives in `TELEGRAM_BOT_TOKEN` and must never be
 * referenced from a client component or prefixed with `NEXT_PUBLIC_` — that
 * would ship it to every visitor's browser.
 */

const API = "https://api.telegram.org";

/** Escapes the five characters Telegram's HTML parse mode cares about. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendTelegramMessage(html: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !chatId) {
    throw new Error(
      "TELEGRAM_BOT_TOKEN or TELEGRAM_ADMIN_CHAT_ID is not set — see .env.example",
    );
  }

  const response = await fetch(`${API}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: html,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    // Telegram returns the reason in the body; keep it server-side only.
    const detail = await response.text().catch(() => "");
    throw new Error(`Telegram sendMessage failed (${response.status}): ${detail}`);
  }
}

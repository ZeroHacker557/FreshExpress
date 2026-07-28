"use server";

import { headers } from "next/headers";
import { getDict, isLocale } from "@/content/i18n";
import { DEFAULT_LOCALE, type Locale } from "@/content/site";
import { isRegionId, regionLabel } from "@/content/regions";
import { businessTypeLabel, isBusinessTypeId } from "@/content/business-types";
import { escapeHtml, sendTelegramMessage } from "@/lib/telegram";
import { FIELD_LIMITS, type FormField, type FormState } from "@/lib/business-form";

/**
 * Naive per-IP throttle. On serverless this map lives per instance, so it is a
 * speed bump rather than a guarantee — enough to stop casual form spam without
 * pulling in an external store.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 5000) {
    for (const [key, stamps] of hits) {
      if (stamps.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }

  return false;
}

function field(formData: FormData, name: FormField) {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw.trim().slice(0, FIELD_LIMITS[name]) : "";
}

function digitsOf(value: string) {
  return value.replace(/\D/g, "");
}

export async function submitBusinessApplication(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const rawLocale = String(formData.get("locale") ?? DEFAULT_LOCALE);
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const t = getDict(locale).business.form;

  // Honeypot: real people never see this input, so anything in it is a bot.
  // Report success so the bot does not learn to work around the check.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success" };
  }

  const values = {
    name: field(formData, "name"),
    phone: field(formData, "phone"),
    company: field(formData, "company"),
    type: field(formData, "type"),
    region: field(formData, "region"),
    city: field(formData, "city"),
    address: field(formData, "address"),
    note: field(formData, "note"),
  };

  const fieldErrors: Partial<Record<FormField, string>> = {};

  if (values.name.length < 2) fieldErrors.name = t.errors.name;
  if (digitsOf(values.phone).length < 7) fieldErrors.phone = t.errors.phone;
  if (values.company.length < 2) fieldErrors.company = t.errors.company;
  if (!isBusinessTypeId(values.type)) fieldErrors.type = t.errors.type;
  if (!isRegionId(values.region)) fieldErrors.region = t.errors.region;

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors };
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return { status: "error", message: t.errors.rateLimit };
  }

  const line = (label: string, value: string) =>
    `${label}: <b>${escapeHtml(value)}</b>`;

  const body = [
    "🚚 <b>Yangi taʼminot arizasi</b>",
    "",
    line("🏢 Tashkilot", values.company),
    line("🏷 Biznes turi", businessTypeLabel(values.type, "uz")),
    line("👤 Masʼul shaxs", values.name),
    line("📞 Telefon", values.phone),
    line("📍 Viloyat", regionLabel(values.region, "uz")),
    values.city ? line("🏙 Shahar / tuman", values.city) : null,
    values.address ? line("📌 Manzil", values.address) : null,
    values.note ? `\n💬 <b>Izoh</b>\n${escapeHtml(values.note)}` : null,
    "",
    `🌐 Sayt tili: ${locale.toUpperCase()}`,
    `🕒 ${new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent" })} (Toshkent)`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await sendTelegramMessage(body);
  } catch (error) {
    // Log server-side; never leak transport detail (or the token) to the client.
    console.error("[business-application] Telegram delivery failed:", error);
    return { status: "error", message: t.errors.generic };
  }

  return { status: "success" };
}

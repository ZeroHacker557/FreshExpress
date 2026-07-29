# Fresh Express — marketing site

Official marketing site for the Fresh Express delivery app. Single job: present
the brand and drive App Store / Google Play installs. Uzbek (Latin) is the
default language, with Russian and English.

- **Stack:** Next.js 15 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Motion
- **Rendering:** fully static (SSG) for all 9 content pages
- **Two sites, one shell.** A mode switcher in the header moves between them:
  - `/[locale]` — the consumer app (default): hero · AI demo · categories · 5 steps · features · app screens · courier band · download CTA
  - `/[locale]/business` — the wholesale supply arm: hero · catalogue · clients + partner logos · process · why us · about · application form
- **Deploy target:** Vercel

```bash
npm install
cp .env.example .env.local   # then fill in the Telegram values
npm run dev
```

Then open <http://localhost:3000> — it redirects to `/uz`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build (must stay clean) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

---

## Where to edit things

| I want to change… | Edit |
| --- | --- |
| Any text on the site | `content/i18n/uz.ts` · `ru.ts` · `en.ts` |
| Store links, phone, email, socials, partners, metrics | `content/site.ts` |
| Photography and badge assets | `content/assets.ts` |
| Colours, type scale, radii, shadows, motion easing | `app/globals.css` (`@theme` block) |
| Page section order | `app/[locale]/page.tsx` |

`content/i18n/uz.ts` is the source of truth: it defines the `Dict` type, and
`ru.ts` / `en.ts` must satisfy it. Add a key to `uz.ts` and TypeScript will tell
you exactly what is missing in the other two.

### Structure

```
app/
  [locale]/          root layout (owns <html lang>), home, 404, OG image
                     business (the B2B landing, its own nav + sections)
                     about · faq · delivery · payment · contact · privacy · terms
  globals.css        the entire design-token layer
  global-not-found.tsx  404 for URLs with no locale segment
  icon.tsx apple-icon.tsx manifest.ts robots.ts sitemap.ts
components/
  ui/                shared primitives (Button, PhoneFrame, Produce, Token, …)
  header/ hero/ trust/ ai/ categories/ how/ features/
  screens/ business/ partner/ cta/ footer/ legal/
                     business/ holds the whole B2B landing
content/             copy, config, asset URLs, regions, business types
lib/                 helpers (platform detection, QR generation, cn)
```

---

## ⚠️ Placeholder tokens — replace before launch

Anything still unknown renders as a visible dashed `{{TOKEN}}` chip, so an
unverified value cannot ship by accident. Search the repo for `{{` to find
them all.

> **⚠️ `METRICS` in `content/site.ts` is the exception.** The store rating
> (`4.8`), download count (`50 000+`) and delivery time (`30 min`) are
> **made-up placeholder figures shown as if they were real**, added on request
> to fill the hero while the real numbers are gathered. They do not render as
> `{{TOKEN}}` chips, so nothing on screen flags them — replace all three with
> verified figures before launch. A fabricated App Store rating in particular
> can get the listing penalised.

### `content/site.ts`

| Token | Meaning |
| --- | --- |
| `SITE_URL` | Production origin (currently `https://freshexpress.uz`) |
| `STORE.ios` | Real App Store URL |
| `STORE.android` | Real Google Play URL |
| `STORE.qrTarget` | URL the QR code points at (ideally a smart redirect page) |
| `{{ADDRESS}}` | Office address (phone and e-mail are already real) |

### `content/i18n/*.ts`

| Token | Meaning |
| --- | --- |
| `{{MAXFIYLIK_SIYOSATI_MATNI}}` | Privacy policy body — must be written by a legal adviser |
| `{{OMMAVIY_OFERTA_MATNI}}` | Public offer body — same |

### Footer pages (`pages` in `content/i18n/*.ts`)

The five standalone pages carry real copy, except for the commercial and legal
specifics nobody has supplied yet — those render as marked chips:
`{{YURIDIK_NOM}}`, `{{STIR}}`, `{{YURIDIK_MANZIL}}`, `{{ISH_VAQTI}}`,
`{{OʻRTACHA_MUDDAT}}`, `{{YETKAZISH_NARXI}}`, `{{MINIMAL_BUYURTMA}}`,
`{{YETKAZISH_HUDUDLARI}}`, `{{QAYTARISH_MUDDATI}}` (and their RU/EN twins).

### Elsewhere

| Token | File |
| --- | --- |
| `{{SANA}}` | `components/legal/LegalPage.tsx` — "last updated" date |
| `{{ISM}}` `{{TELEFON}}` | `components/ui/AppScreens.tsx` — name/phone in the profile mockup |
| `{{ICON_192}}` `{{ICON_512}}` | `app/manifest.ts` — real PWA icons |

**Also illustrative, not verified:** the product names, quantities and prices
inside the phone mockups and the AI chat demo (`content/i18n/*.ts` → `app.products`
and `ai.scripts`). They exist so the mockups look like a real product. Swap them
for real catalogue entries, or leave them — but do not quote them as real prices.

---

## Assets still needed

| Asset | Spec | Currently |
| --- | --- | --- |
| **Logo** | SVG, light + dark variants | Placeholder wordmark in `components/ui/Logo.tsx`, traced from the mark on the hero shot |
| **App Store badge** | Official SVG from [Apple](https://developer.apple.com/app-store/marketing/guidelines/) → `public/badges/app-store.svg` | Neutral on-brand store button (badges are trademarked artwork and are deliberately **not** redrawn) |
| **Google Play badge** | Official SVG from [Google](https://play.google.com/intl/en_us/badges/) → `public/badges/google-play.svg` | as above |
| **App screenshots** | 1290×2796 PNG (iPhone 15 Pro Max), 5 screens | App UI drawn in code (`components/ui/AppScreens.tsx`) |
| **Hero shot** | supplied — `public/img/hero.png` (1111×1123, transparent PNG) | ✅ real asset, LCP element |
| **Category photography** | supplied — `public/img/categories/*.png` | ✅ real assets |
| **Partner logos** | `public/img/partners/*` — one per entry in `PARTNERS` (`content/site.ts`) | ✅ all 11 supplied |
| **Courier photo** | 1 image, ≥1600×900 | picsum.photos placeholder |
| **PWA icons** | 192×192 and 512×512 PNG → `public/icons/` | Generated from the brand mark |

Once real badges exist, set `OFFICIAL_BADGES.ready = true` in `content/assets.ts`.
Once real photography exists, replace the URLs in `content/assets.ts` and drop
`picsum.photos` from `images.remotePatterns` in `next.config.ts`.

The courier band photo (`COURIER_IMAGE` in `content/assets.ts`) is still a
picsum.photos placeholder rendered under a green duotone (`.duotone` in
`app/globals.css`), so an arbitrary image still reads as part of the brand.
Once a real courier photo exists, swap the URL and drop the `.duotone` class
in `components/partner/PartnerBand.tsx`.

---

## The B2B supply site

`/[locale]/business` is the wholesale side of the company and is **independent
of the consumer app**: Fresh Express supplies stock to restaurants, cafés,
hotels, private schools, catering kitchens and shops. Keep the copy off the app
— a visitor here is a buyer, not an app user.

It is a separate landing with its own navigation. `Header` picks its variant
from the URL, so no prop threading is needed. All of its copy lives under
`business` in `content/i18n/*.ts`.

**Section anchors** use `components/ui/AnchorLink.tsx`: on the page that owns
the anchor it stays a bare `#hash`, everywhere else it becomes `/uz/...#hash`.
Without it, a nav link on a footer page silently does nothing.

The form collects applications and delivers them to Telegram. Nothing is stored:
it posts to a Server Action (`app/actions/business-application.ts`) which
validates the input and calls the Bot API.

**Environment variables** (see `.env.example`; set the same two on Vercel under
Project → Settings → Environment Variables):

| Variable | Meaning |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | Bot token from @BotFather |
| `TELEGRAM_ADMIN_CHAT_ID` | Numeric chat id that receives applications |

Neither is prefixed with `NEXT_PUBLIC_`, so the token never reaches the browser.
The admin must have pressed **/start** on the bot at least once or Telegram
refuses to deliver. Changing `.env.local` requires a dev-server restart.

**Anti-spam:** a hidden honeypot field plus a per-IP throttle (3 submissions per
10 minutes) in the action. The throttle is an in-memory `Map`, so on serverless
it resets per instance — a speed bump, not a guarantee. If the form starts
attracting real abuse, move the counter to Upstash/Redis or put Turnstile in
front of it.

**Regions** live in `content/regions.ts` and **business types** in
`content/business-types.ts`, both with per-locale labels. The Telegram message
always renders them in Uzbek regardless of the site language the applicant used.

Required fields: organisation name, business type, region, contact person,
phone. City, address and notes are optional.

---

## Design system notes

**Colour.** `--color-green` (`#14A05A`) is the brand green for graphics, icons
and large shapes. Text-bearing green surfaces use `--color-green-cta`
(`#0E7A45`) instead: white on the brand green is only 3.38:1 and fails WCAG AA.
The same applies to the accent: `--color-citrus` (`#FF7A29`) is for shapes,
`--color-citrus-ink` (`#C2410C`) is the one used for orange text on light
backgrounds. `--color-lime` signals anything AI-related; citrus is allowed at
most twice per viewport.

**Type.** Bricolage Grotesque for display, Manrope for text — both variable,
both self-hosted through `next/font`. Bricolage covers Latin Extended, so Uzbek
`oʻ gʻ ʼ ʻ` render correctly; it has **no Cyrillic**, so the Russian locale falls
back to Manrope 800 for headings (`:lang(ru)` rule in `globals.css`). This is
deliberate, not an accident.

Copy uses the modifier letters `ʻ` (U+02BB) and `ʼ` (U+02BC) — never the
straight quote `'`.

**Motion.** One entrance animation for the whole site (`components/ui/Reveal.tsx`):
500ms, y+16, 60ms stagger, fires once. Scroll parallax is capped at 40px. Every
animation collapses under `prefers-reduced-motion: reduce`.

**Dark mode.** A designed palette, not an inversion. Set by the inline script in
`app/[locale]/layout.tsx` before first paint, so there is no light flash; the
toggle persists to `localStorage` under `fx-theme`.

---

## i18n

Routes are `/uz`, `/ru`, `/en`; `/` redirects to `/uz` (`next.config.ts`).
Only those three locales are generated, so any other first segment 404s.
`hreflang` alternates and per-locale canonicals are emitted from
`generateMetadata` in `app/[locale]/layout.tsx`.

To add a locale: add it to `LOCALES` in `content/site.ts`, add an `HTML_LANG`
entry, create `content/i18n/<locale>.ts` satisfying `Dict`, and register it in
`content/i18n/index.ts`.

## Analytics

Every CTA carries a `data-analytics="…"` attribute (`store-ios`, `store-android`,
`download-desktop-qr`, `nav-*`, `partner-shop`, `partner-courier`, …). Wire your
analytics tool to that attribute rather than adding per-component handlers.

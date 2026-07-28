import type { Dict } from "@/content/i18n";
import { StatusBar, TabBar } from "./PhoneFrame";
import { Carrot, Herb, Milk, Non, Strawberry, Tomato } from "./Produce";

/**
 * The in-app UI is drawn in code, not screenshotted, so the site is complete
 * before real screenshots exist. Every price shown here is illustrative —
 * see README.md → "Placeholder tokens".
 */

const CARD =
  "rounded-2xl bg-paper shadow-[0_8px_20px_-12px_rgb(14_27_20/0.25)] ring-1 ring-ink/5";

function Avatar() {
  return (
    <span className="grid size-7 place-items-center rounded-full bg-green/15 text-[0.5rem] font-semibold text-green-deep">
      FE
    </span>
  );
}

export function HomeScreen({ d }: { d: Dict }) {
  const cats = [
    { Icon: Tomato, label: d.categories.items.produce.title },
    { Icon: Non, label: d.categories.items.bakery.title },
    { Icon: Milk, label: d.categories.items.dairy.title },
    { Icon: Herb, label: d.categories.items.home.title },
  ];
  const icons = [Tomato, Carrot, Non, Milk];

  return (
    <div className="flex h-full flex-col bg-cream text-ink">
      <StatusBar />
      <div className="flex-1 overflow-hidden px-4 pt-1">
        <div className="flex items-center justify-between">
          <div className="leading-tight">
            <p className="text-[0.5rem] text-ink/45">{d.app.deliverTo}</p>
            <p className="text-[0.6875rem] font-semibold">{d.app.address} ▾</p>
          </div>
          <Avatar />
        </div>

        <div className="mt-3 flex h-8 items-center gap-2 rounded-full bg-paper px-3 ring-1 ring-ink/6">
          <svg viewBox="0 0 24 24" className="size-3 text-ink/35" fill="none">
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-[0.625rem] text-ink/40">{d.app.search}</span>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-green-ink p-3">
          <span className="grid size-7 shrink-0 place-items-center rounded-xl bg-lime">
            <svg viewBox="0 0 24 24" className="size-4 text-green-ink" fill="currentColor">
              <path d="M12 2.5 13.7 8l5.8.3-4.5 3.6 1.6 5.6L12 14.4 7.4 17.5 9 11.9 4.5 8.3 10.3 8 12 2.5Z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="text-[0.625rem] font-semibold text-lime">{d.app.aiTitle}</p>
            <p className="text-[0.5625rem] text-cream/70">{d.app.aiText}</p>
          </div>
        </div>

        <div className="mt-3.5 flex justify-between">
          {cats.map(({ Icon, label }) => (
            <div key={label} className="flex w-[22%] flex-col items-center gap-1">
              <span className="grid aspect-square w-full place-items-center rounded-2xl bg-paper ring-1 ring-ink/5">
                <Icon className="size-6" />
              </span>
              <span className="line-clamp-1 text-[0.4375rem] text-ink/55">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-3.5 flex items-baseline justify-between">
          <p className="text-[0.6875rem] font-semibold">{d.app.freshToday}</p>
          <p className="text-[0.5625rem] text-green-deep">{d.app.seeAll}</p>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2">
          {d.app.products.map((p, i) => {
            const Icon = icons[i];
            return (
              <div key={p.name} className={`${CARD} p-2`}>
                <span className="grid h-12 w-full place-items-center rounded-xl bg-cream">
                  <Icon className="size-9" />
                </span>
                <p className="mt-1.5 text-[0.5625rem] font-semibold">{p.name}</p>
                <p className="text-[0.4375rem] text-ink/40">{p.unit}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-[0.5625rem] font-semibold text-green-deep">
                    {p.price}
                  </span>
                  <span className="grid size-4 place-items-center rounded-full bg-green-cta text-[0.5625rem] leading-none text-white">
                    +
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <TabBar active={0} />
    </div>
  );
}

/** Static end-state of the AI conversation, for the screenshot rail. */
export function ChatScreen({ d }: { d: Dict }) {
  const script = d.ai.scripts[0];

  return (
    <div className="flex h-full flex-col bg-cream text-ink">
      <StatusBar />
      <div className="flex items-center gap-2 border-b border-ink/6 px-4 pt-1 pb-2.5">
        <span className="grid size-7 place-items-center rounded-xl bg-green-ink">
          <svg viewBox="0 0 24 24" className="size-4 text-lime" fill="currentColor">
            <path d="M12 2.5 13.7 8l5.8.3-4.5 3.6 1.6 5.6L12 14.4 7.4 17.5 9 11.9 4.5 8.3 10.3 8 12 2.5Z" />
          </svg>
        </span>
        <p className="flex-1 text-[0.6875rem] font-semibold">{d.ai.eyebrow}</p>
        <span className="rounded-full bg-ink/6 px-2 py-0.5 text-[0.5rem] text-ink/50">
          {d.common.demo}
        </span>
      </div>

      <div className="flex-1 space-y-2 px-3 py-3">
        <div className="flex justify-end">
          <p className="max-w-[80%] rounded-2xl rounded-br-md bg-green-cta px-3 py-2 text-[0.625rem] leading-snug text-white">
            {script.user}
          </p>
        </div>
        <div className="flex">
          <p className="max-w-[86%] rounded-2xl rounded-bl-md bg-paper px-3 py-2 text-[0.625rem] leading-snug ring-1 ring-ink/5">
            {script.reply}
          </p>
        </div>
        <ul className="space-y-1.5 pt-0.5">
          {script.items.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2 rounded-xl bg-paper p-1.5 ring-1 ring-ink/5"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-cream">
                <svg viewBox="0 0 24 24" className="size-3 text-green" fill="none">
                  <path
                    d="m5 12.5 4.5 4.5L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.5625rem] font-medium">
                {item.name}
              </span>
              <span className="text-[0.5rem] text-ink/45">{item.qty}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-2 border-t border-ink/6 bg-paper px-3 py-2.5 pb-6">
        <span className="flex h-8 flex-1 items-center rounded-full bg-cream px-3 text-[0.5625rem] text-ink/35 ring-1 ring-ink/6">
          {d.app.search}
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-green-cta text-white">
          <svg viewBox="0 0 24 24" className="size-4" fill="none">
            <path
              d="M12 4v10m0-10 4 4m-4-4-4 4M5 18h14"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export function BasketScreen({ d }: { d: Dict }) {
  const icons = [Tomato, Carrot, Non];
  const rows = d.app.products.slice(0, 3);

  return (
    <div className="flex h-full flex-col bg-cream text-ink">
      <StatusBar />
      <div className="flex-1 overflow-hidden px-4 pt-2">
        <p className="text-[0.875rem] font-semibold">{d.app.cart}</p>

        <div className="mt-3 space-y-2">
          {rows.map((p, i) => {
            const Icon = icons[i];
            return (
              <div key={p.name} className={`${CARD} flex items-center gap-2.5 p-2`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-cream">
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[0.625rem] font-semibold">{p.name}</p>
                  <p className="text-[0.5rem] text-ink/40">{p.unit}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="grid size-4 place-items-center rounded-full bg-ink/6 text-[0.5rem] leading-none">
                    −
                  </span>
                  <span className="text-[0.5625rem] font-semibold">1</span>
                  <span className="grid size-4 place-items-center rounded-full bg-green-cta text-[0.5rem] leading-none text-white">
                    +
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`${CARD} mt-3 space-y-1.5 p-3`}>
          <div className="flex justify-between text-[0.5625rem] text-ink/50">
            <span>{d.app.delivery}</span>
            <span className="font-semibold text-green-deep">{d.app.free}</span>
          </div>
          <div className="h-px bg-ink/6" />
          <div className="flex items-baseline justify-between">
            <span className="text-[0.625rem] font-semibold">{d.app.total}</span>
            <span className="text-[0.75rem] font-semibold">
              28 500{" "}
              <span className="text-[0.5rem] font-normal text-ink/45">
                {d.app.currency}
              </span>
            </span>
          </div>
        </div>

        <div className="mt-3 grid h-10 place-items-center rounded-full bg-green-cta text-[0.6875rem] font-semibold text-white">
          {d.app.checkout}
        </div>
      </div>
      <TabBar active={2} />
    </div>
  );
}

function MiniMap() {
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" aria-hidden>
      <rect width="200" height="260" fill="#E8EFE6" />
      <g stroke="#D3E0CE" strokeWidth="10">
        <path d="M-10 70h220M-10 175h220M55 -10v280M148 -10v280" />
      </g>
      <g fill="#DCE7D8">
        <rect x="8" y="12" width="38" height="44" rx="5" />
        <rect x="66" y="12" width="70" height="44" rx="5" />
        <rect x="158" y="86" width="36" height="76" rx="5" />
        <rect x="8" y="190" width="38" height="58" rx="5" />
      </g>
      <path
        d="M40 232C40 190 96 196 96 150s60-40 60-84"
        stroke="#14A05A"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 9"
        fill="none"
        opacity=".55"
      />
      <path
        d="M40 232C40 200 78 202 90 175"
        stroke="#14A05A"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="40" cy="232" r="6" fill="#0B5A34" />
      <circle cx="156" cy="66" r="9" fill="#fff" stroke="#14A05A" strokeWidth="3" />
      <g transform="translate(90 175)">
        <circle r="13" fill="#14A05A" opacity=".18" />
        <circle r="7.5" fill="#14A05A" stroke="#fff" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function TrackingScreen({ d }: { d: Dict }) {
  return (
    <div className="relative flex h-full flex-col bg-cream text-ink">
      <div className="absolute inset-0">
        <MiniMap />
      </div>
      <div className="relative">
        <StatusBar />
      </div>
      <div className="relative mt-auto p-3 pb-16">
        <div className={`${CARD} p-3`}>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-green" />
            <p className="text-[0.625rem] font-semibold">{d.app.trackTitle}</p>
          </div>
          <p className="mt-2 text-[0.5rem] text-ink/45">{d.app.trackEta}</p>
          <p className="font-display text-[1.25rem] leading-none font-semibold tracking-tight text-green-deep">
            12<span className="text-[0.625rem] font-normal"> min</span>
          </p>
          <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-cream p-2">
            <span className="grid size-7 place-items-center rounded-full bg-green/15 text-[0.5rem] font-semibold text-green-deep">
              ●
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[0.5625rem] font-semibold">{d.app.courier}</p>
              <p className="text-[0.4375rem] text-ink/40">{d.app.address}</p>
            </div>
            <span className="grid size-6 place-items-center rounded-full bg-green-cta text-white">
              <svg viewBox="0 0 24 24" className="size-3" fill="currentColor">
                <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <TabBar active={1} />
    </div>
  );
}

export function ProfileScreen({ d }: { d: Dict }) {
  const rows = [d.app.addresses, d.app.orders, d.app.payments, d.app.support];

  return (
    <div className="flex h-full flex-col bg-cream text-ink">
      <StatusBar />
      <div className="flex-1 px-4 pt-2">
        <p className="text-[0.875rem] font-semibold">{d.app.profile}</p>

        <div className={`${CARD} mt-3 flex items-center gap-3 p-3`}>
          <span className="grid size-10 place-items-center rounded-full bg-green/15 text-[0.6875rem] font-semibold text-green-deep">
            FE
          </span>
          <div className="leading-tight">
            <p className="text-[0.6875rem] font-semibold">{"{{ISM}}"}</p>
            <p className="text-[0.5rem] text-ink/40">{"{{TELEFON}}"}</p>
          </div>
        </div>

        <div className={`${CARD} mt-3 divide-y divide-ink/6`}>
          {rows.map((row) => (
            <div key={row} className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[0.5875rem]">{row}</span>
              <svg viewBox="0 0 24 24" className="size-3 text-ink/25" fill="none">
                <path
                  d="m9 5 7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-lime/25 p-2.5">
          <Strawberry className="size-6" />
          <p className="text-[0.5rem] leading-tight text-green-ink">{d.app.aiText}</p>
        </div>
      </div>
      <TabBar active={3} />
    </div>
  );
}

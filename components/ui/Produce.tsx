import type { SVGProps } from "react";

/**
 * The signature visual device: cut-out produce that floats around the phone
 * mockups. Drawn as SVG rather than sourced as transparent PNGs so the shapes
 * stay crisp at any size, weigh nothing, and never 404 while real photography
 * is still being shot.
 */

type Props = SVGProps<SVGSVGElement>;

const base = (p: Props) => ({
  viewBox: "0 0 100 100",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true as const,
  focusable: "false" as const,
  ...p,
});

export function Tomato(p: Props) {
  return (
    <svg {...base(p)}>
      <circle cx="50" cy="57" r="35" fill="#E4523B" />
      <path
        d="M50 92c19.3 0 35-15.7 35-35 0-6.6-1.8-12.8-5-18 1.9 4.6 3 9.7 3 15 0 21-17 38-38 38-5.3 0-10.4-1.1-15-3 6 5 13.7 8 20 8Z"
        fill="#C9402C"
      />
      <ellipse
        cx="37"
        cy="43"
        rx="10"
        ry="6.5"
        fill="#fff"
        opacity=".32"
        transform="rotate(-28 37 43)"
      />
      <path
        d="M50 25c1-6 5-10 11-12-1 5-2 9-4 11 5-3 10-3 15-1-4 4-9 6-13 6 4 2 7 5 9 10-6-2-10-5-13-8-1 2-3 4-5 4s-4-2-5-4c-3 3-7 6-13 8 2-5 5-8 9-10-4 0-9-2-13-6 5-2 10-2 15 1-2-2-3-6-4-11 6 2 10 6 11 12Z"
        fill="#2E8F51"
      />
    </svg>
  );
}

export function Carrot(p: Props) {
  return (
    <svg {...base(p)}>
      <path
        d="M50 33c14 0 24 9 24 21 0 11-16 40-24 40S26 65 26 54c0-12 10-21 24-21Z"
        fill="#F0812C"
      />
      <path
        d="M56 35c9 3 15 10 15 19 0 11-15 38-22 40 12-6 24-33 24-44 0-7-7-13-17-15Z"
        fill="#D96A1C"
      />
      <g stroke="#fff" strokeOpacity=".45" strokeWidth="2.4" strokeLinecap="round">
        <path d="M40 50h8" />
        <path d="M52 62h8" />
        <path d="M42 73h6" />
      </g>
      <path
        d="M50 34c-3-9-11-15-21-16 2 9 10 15 21 16Zm0 0c3-9 11-15 21-16-2 9-10 15-21 16Zm0 0c0-10-5-18-13-23-1 10 4 19 13 23Z"
        fill="#3EA45D"
      />
    </svg>
  );
}

export function Herb(p: Props) {
  return (
    <svg {...base(p)}>
      <path
        d="M50 92c0-18-3-31-9-40 8 3 13 12 15 26 3-18 12-30 27-36-3 19-13 32-30 39"
        fill="#3EA45D"
      />
      <path
        d="M50 78c-6-16-16-26-31-30 4 18 15 29 31 34"
        fill="#2E8F51"
      />
      <path
        d="M49 92c0-14-1-25-4-33"
        stroke="#1E7A3E"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Round tandoor bread — the most local shape in the set. */
export function Non(p: Props) {
  return (
    <svg {...base(p)}>
      <circle cx="50" cy="50" r="40" fill="#E3B478" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#CE9A5C" strokeWidth="3" />
      <circle cx="50" cy="50" r="25" fill="#CE9A5C" />
      <circle
        cx="50"
        cy="50"
        r="25"
        fill="none"
        stroke="#B7823F"
        strokeWidth="2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      <g fill="#A9762F">
        <circle cx="50" cy="50" r="3" />
        <circle cx="50" cy="40" r="2" />
        <circle cx="50" cy="60" r="2" />
        <circle cx="40" cy="50" r="2" />
        <circle cx="60" cy="50" r="2" />
      </g>
      <ellipse cx="34" cy="30" rx="10" ry="5" fill="#fff" opacity=".22" transform="rotate(-30 34 30)" />
    </svg>
  );
}

export function Strawberry(p: Props) {
  return (
    <svg {...base(p)}>
      <path
        d="M50 92c-15 0-27-13-27-29 0-12 12-21 27-21s27 9 27 21c0 16-12 29-27 29Z"
        fill="#E24A4A"
      />
      <path
        d="M62 44c9 4 15 11 15 19 0 16-12 29-27 29-3 0-6-1-9-2 17-1 30-14 30-30 0-6-3-12-9-16Z"
        fill="#C43A3C"
      />
      <g fill="#FFD9A0">
        <ellipse cx="42" cy="58" rx="2.2" ry="3" />
        <ellipse cx="56" cy="56" rx="2.2" ry="3" />
        <ellipse cx="49" cy="68" rx="2.2" ry="3" />
        <ellipse cx="63" cy="68" rx="2.2" ry="3" />
        <ellipse cx="36" cy="70" rx="2.2" ry="3" />
        <ellipse cx="50" cy="80" rx="2.2" ry="3" />
      </g>
      <path
        d="M50 42c-4-8-13-12-23-11 3 8 12 12 23 11Zm0 0c4-8 13-12 23-11-3 8-12 12-23 11Z"
        fill="#2E8F51"
      />
      <path d="M50 42V26" stroke="#2E8F51" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Lemon(p: Props) {
  return (
    <svg {...base(p)}>
      <g transform="rotate(-16 50 54)">
        <ellipse cx="50" cy="54" rx="35" ry="27" fill="#F3C43B" />
        <path
          d="M85 54c0 15-16 27-35 27-5 0-10-1-14-3 17-1 31-12 31-26 0-9-6-17-16-22 20 1 34 12 34 24Z"
          fill="#DEAB24"
        />
        <path d="M85 54c4-1 7-2 7-4s-3-3-7-4Z" fill="#DEAB24" />
        <path d="M15 54c-4-1-7-2-7-4s3-3 7-4Z" fill="#F3C43B" />
        <ellipse cx="36" cy="42" rx="10" ry="5.5" fill="#fff" opacity=".38" transform="rotate(-20 36 42)" />
      </g>
      <path d="M62 28c8-7 18-9 27-6-5 8-15 11-27 6Z" fill="#3EA45D" />
    </svg>
  );
}

export function Milk(p: Props) {
  return (
    <svg {...base(p)}>
      <path d="M28 40h44v44a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V40Z" fill="#F5F2EB" />
      <path d="M60 40h12v44a8 8 0 0 1-8 8h-8a8 8 0 0 0 4-8V40Z" fill="#E3DED2" />
      <path d="M28 40 50 15l22 25H28Z" fill="#E9E4D8" />
      <path d="M50 15l22 25H60L50 15Z" fill="#D8D2C4" />
      <rect x="35" y="55" width="30" height="24" rx="6" fill="#14A05A" opacity=".2" />
      <path
        d="M43 72c0-7 3-12 7-16 4 4 7 9 7 16a7 7 0 0 1-14 0Z"
        fill="#14A05A"
        opacity=".55"
      />
    </svg>
  );
}

export function Pepper(p: Props) {
  return (
    <svg {...base(p)}>
      <path
        d="M50 32c14 0 27 9 27 26 0 19-13 34-27 34S23 77 23 58c0-17 13-26 27-26Z"
        fill="#49AE55"
      />
      <path
        d="M60 34c10 4 17 12 17 24 0 19-13 34-27 34-3 0-6-1-9-2 15-3 26-17 26-33 0-10-3-18-7-23Z"
        fill="#35913F"
      />
      <path
        d="M34 48c0-7 4-12 10-15-1 6-3 11-6 15-1 2-4 2-4 0Z"
        fill="#fff"
        opacity=".3"
      />
      <path d="M50 33V22" stroke="#2C7A36" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M38 26c6-4 18-4 24 0-6 4-18 4-24 0Z"
        fill="#2C7A36"
      />
    </svg>
  );
}

export const PRODUCE = {
  tomato: Tomato,
  carrot: Carrot,
  herb: Herb,
  non: Non,
  strawberry: Strawberry,
  lemon: Lemon,
  milk: Milk,
  pepper: Pepper,
} as const;

export type ProduceName = keyof typeof PRODUCE;

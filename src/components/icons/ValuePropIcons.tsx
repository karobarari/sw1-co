import type { SVGProps } from "react";

// Line-art icons inherit color via `currentColor` — set the color with a
// Tailwind text utility on the element (e.g. className="text-ink-soft").

export function BottleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 58"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="15" y="12" width="10" height="6" rx="1" />
      <line x1="17" y1="18" x2="17" y2="20" />
      <line x1="23" y1="18" x2="23" y2="20" />
      <rect x="10" y="20" width="21" height="28" rx="3" />
    </svg>
  );
}

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 46 52"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M30.3,9 C33.5,13.7 33.3,19.3 31.8,23.5 C30.2,29.3 24.8,34.7 18,36.2 C16,35 14.3,30.3 15,25.2 C16,18.3 25,11.5 30.3,9 Z" />
      <path d="M29.7,10.3 C24.3,19.7 18.8,31.3 15,43.8" />
    </svg>
  );
}

export function GiftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 50 47"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M25.3,13.7 C24.3,10 21,7.3 18.3,8.3 C15.7,9.3 15.3,12.3 19,13.3 C22,14.2 24.7,14 25.3,13.7 Z" />
      <path d="M25.3,13.7 C25.7,10 29.7,7.3 32.3,8.3 C35,9.3 35.3,12.3 31.7,13.3 C28.7,14.2 26,14 25.3,13.7 Z" />
      <rect x="13.3" y="14" width="24" height="7.3" rx="0.8" />
      <rect x="14.7" y="21.3" width="21.3" height="11.7" rx="0.6" />
      <line x1="24.3" y1="14" x2="24.3" y2="33" />
      <line x1="26.7" y1="14" x2="26.7" y2="33" />
    </svg>
  );
}

// The Union Jack is multi-tone, so it uses fixed brand-taupe colors
// rather than currentColor.
export function FlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" {...props}>
      <defs>
        <clipPath id="ujFlagClip">
          <rect width="60" height="30" />
        </clipPath>
        <clipPath id="ujFlagSaltire">
          <path d="M30,15 L60,0 H60 z M30,15 L60,30 H60 V30 z M30,15 L0,30 H0 V30 z M30,15 L0,0 H0 z" />
        </clipPath>
      </defs>
      <g transform="translate(0,2) scale(0.933,1.2)" clipPath="url(#ujFlagClip)">
        <rect width="60" height="30" fill="#8c7f72" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ece6df" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath="url(#ujFlagSaltire)"
          stroke="#5f4f43"
          strokeWidth="4"
        />
        <path d="M30,0 V30 M0,15 H60" stroke="#ece6df" strokeWidth="10" />
        <path d="M30,0 V30 M0,15 H60" stroke="#5f4f43" strokeWidth="6" />
      </g>
    </svg>
  );
}

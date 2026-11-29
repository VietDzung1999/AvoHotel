import React from 'react';

/**
 * Confidential room mark — red shield with a gold padlock, redrawn as a vector so it
 * has a transparent background, stays crisp at any size and works in light / dark mode.
 */
export function ConfidentialIcon({ className = 'h-5 w-5' }: {className?: string;tone?: string;}) {
  return (
    <svg viewBox="0 0 32 32" className={`inline-block shrink-0 ${className}`} role="img" aria-label="Confidential room">
      <title>Confidential room</title>
      <path d="M16 2.5 4.5 6.6v8.1c0 7.3 4.9 12.6 11.5 14.8 6.6-2.2 11.5-7.5 11.5-14.8V6.6L16 2.5Z" fill="#ef4444" />
      <path d="M16 2.5v27c6.6-2.2 11.5-7.5 11.5-14.8V6.6L16 2.5Z" fill="#c81e1e" />
      <path
        d="M12.7 14.4v-2.1a3.3 3.3 0 0 1 6.6 0v2.1"
        fill="none"
        stroke="#fcd34d"
        strokeWidth="2.1"
        strokeLinecap="round" />
      
      <rect x="10.6" y="14" width="10.8" height="8.6" rx="1.8" fill="#fbbf24" />
      <circle cx="16" cy="17.6" r="1.3" fill="#92400e" />
      <rect x="15.35" y="17.8" width="1.3" height="2.7" rx="0.65" fill="#92400e" />
    </svg>);

}

/** Raised white disc holding the confidential icon so it stands off any surface. */
export function ConfidentialBadge({ size = 'sm' }: {size?: 'xs' | 'sm' | 'md';}) {
  const box = size === 'md' ? 'h-7 w-7' : size === 'xs' ? 'h-5 w-5' : 'h-6 w-6';
  const img = size === 'md' ? 'h-5 w-5' : size === 'xs' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <span
      className={`flex ${box} shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-red-200`}
      title="Confidential room">
      
      <ConfidentialIcon className={img} />
    </span>);

}

/**
 * Corner seal for confidential room cards. It sits on the card's top-right corner,
 * outside the content rows, so it is the first thing seen and never covers text.
 */
export function ConfidentialSeal() {
  return (
    <span
      className="pointer-events-none absolute -right-1.5 -top-1.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md ring-2 ring-red-100"
      title="Confidential room">
      
      <ConfidentialIcon className="h-6 w-6" />
    </span>);

}

/** Centre marker kept for surfaces that still overlay the icon (Worksheet). */
export function ConfidentialOverlay({ rounded = 'rounded-lg' }: {rounded?: string;}) {
  return (
    <span className={`pointer-events-none absolute inset-0 flex items-center justify-center pt-6 ${rounded}`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-red-100">
        <ConfidentialIcon className="h-7 w-7" />
      </span>
    </span>);

}

/** Masked guest name shown on lists and maps; the real name stays in the detail panel. */
export function ConfidentialGuestName({ className = '' }: {className?: string;}) {
  return <span className={`truncate font-semibold italic text-red-700 ${className}`}>Confidential guest</span>;
}

/** Header chip + notice used inside detail panels. */
export function ConfidentialChip() {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-red-50 py-0.5 pl-1 pr-1.5 text-[10.5px] font-bold uppercase tracking-wide text-red-700 ring-1 ring-red-200">
      <ConfidentialIcon className="h-3.5 w-3.5" />
      Confidential
    </span>);

}

export function ConfidentialNotice() {
  return (
    <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-900">
      <ConfidentialIcon className="mt-px h-4 w-4" />
      <span>
        <span className="font-semibold">Confidential room.</span> Do not disclose the guest&rsquo;s name, room number
        or stay details to callers or visitors.
      </span>
    </p>);

}
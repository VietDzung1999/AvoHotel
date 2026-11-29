import React from 'react';

/** Filled pink disc with a white question mark — the PMS "Special Services" marker. */
export function SpecialServiceIcon({ className = 'h-4 w-4' }: {className?: string;}) {
  return (
    <svg viewBox="0 0 16 16" className={`shrink-0 ${className}`} role="img" aria-label="Special services">
      <circle cx="8" cy="8" r="8" fill="#EC4899" />
      <path
        d="M6.1 6.1a1.95 1.95 0 0 1 3.8.55c0 1.3-1.9 1.6-1.9 2.75"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round" />
      
      <circle cx="8" cy="11.9" r="0.95" fill="#fff" />
    </svg>);

}
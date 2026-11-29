import React from 'react';
import { hkStateStyles, type HkState } from '../../data/worksheet';

const hkOrder: HkState[] = ['Inspected', 'Clean', 'Dirty', 'TouchUp'];

/** Same HK colours as every dot in the system. */
export const hkBarTone: Record<HkState, string> = {
  Inspected: hkStateStyles.Inspected.dot,
  Clean: hkStateStyles.Clean.dot,
  Dirty: hkStateStyles.Dirty.dot,
  TouchUp: hkStateStyles.TouchUp.dot
};

type HkRatioBarProps = {
  counts: Record<HkState, number>;
  /** Stacked = bar above the counts (location cards); inline = bar and counts on one row. */
  layout?: 'stacked' | 'inline';
  className?: string;
};

/** Proportional bar of HK states, shared by location cards and the room list headings. */
export function HkRatioBar({ counts, layout = 'stacked', className = '' }: HkRatioBarProps) {
  const total = Math.max(
    1,
    hkOrder.reduce((sum, key) => sum + counts[key], 0)
  );
  const label = hkOrder.map((key) => `${key} ${counts[key]}`).join(', ');

  const bar =
  <span
    className={`flex h-1.5 gap-0.5 overflow-hidden rounded-full bg-slate-100 ${
    layout === 'stacked' ? 'mx-auto w-[88%]' : 'w-24 shrink-0 sm:w-32'}`
    }
    aria-hidden="true">
    
      {hkOrder.map((key) =>
    counts[key] === 0 ? null :
    <span key={key} className={`rounded-full ${hkBarTone[key]}`} style={{ width: `${counts[key] / total * 100}%` }} />

    )}
    </span>;


  const numbers =
  <span className={`flex items-center ${layout === 'stacked' ? 'mt-1.5 justify-between' : 'gap-2.5'}`}>
      {hkOrder.map((key) =>
    <span key={key} className="flex items-center gap-1 text-[11px] text-ink-muted" title={key}>
          <span className={`h-2 w-2 rounded-full ${hkBarTone[key]}`} aria-hidden="true" />
          <span className="font-semibold tabular-nums text-ink">{counts[key]}</span>
        </span>
    )}
    </span>;


  return (
    <span
      role="img"
      aria-label={label}
      className={layout === 'stacked' ? `block px-1 ${className}` : `flex items-center gap-2.5 ${className}`}>
      
      {bar}
      {numbers}
    </span>);

}
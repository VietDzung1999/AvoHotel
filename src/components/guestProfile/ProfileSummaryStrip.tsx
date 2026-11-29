import React from 'react';
import { HistoryIcon, MoonIcon, RepeatIcon, WalletIcon } from 'lucide-react';
import { isEmptyValue, type GuestRecord } from '../../data/guestProfiles';

type ProfileSummaryStripProps = {
  guest: GuestRecord;
  /** Inline version for the full-screen header: no panel chrome, tighter cells. */
  inline?: boolean;
};

type Cell = {icon: typeof RepeatIcon;label: string;value: string;sub?: string;strong?: boolean;};

/**
 * Relationship with the hotel in four equal cells split by hairline dividers.
 * Brand tint panel in the side-panel layout; borderless inline row in the full-screen header.
 */
export function ProfileSummaryStrip({ guest, inline = false }: ProfileSummaryStripProps) {
  const noStays = guest.totalStays === 0;
  const cells: Cell[] = [
  { icon: RepeatIcon, label: 'Total stays', value: String(guest.totalStays) },
  { icon: MoonIcon, label: 'Total nights', value: String(guest.totalNights) },
  { icon: WalletIcon, label: 'Total revenue', value: guest.totalRevenue, sub: 'VND', strong: true },
  {
    icon: HistoryIcon,
    label: 'Last visit',
    value: isEmptyValue(guest.lastVisit) ? '—' : guest.lastVisit,
    sub: isEmptyValue(guest.lastRoom) ? undefined : `Rm ${guest.lastRoom}`
  }];


  return (
    <dl
      className={`grid grid-cols-2 sm:grid-cols-4 ${
      inline ?
      'divide-x divide-brand-200' :
      'gap-y-1 overflow-hidden rounded-lg border border-brand-100 bg-brand-50 py-0.5 sm:gap-y-0 sm:divide-x sm:divide-brand-200'}`
      }>
      
      {cells.map(({ icon: Icon, label, value, sub, strong }) =>
      <div key={label} className={`min-w-0 ${inline ? 'px-3.5 first:pl-0 last:pr-0' : 'px-3 py-2'}`}>
          <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-brand-700">
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span className="truncate">{label}</span>
          </dt>
          <dd
          className={`mt-0.5 truncate font-bold leading-tight tabular-nums ${inline ? 'text-[14px]' : 'text-[15px]'} ${
          noStays ? 'text-ink-faint' : strong ? 'text-brand' : 'text-ink'}`
          }>
          
            {noStays && label !== 'Last visit' ? '0' : value}
            {sub && !noStays && <span className="ml-1 text-[10.5px] font-semibold text-ink-muted">{sub}</span>}
          </dd>
        </div>
      )}
    </dl>);

}
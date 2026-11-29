import React from 'react';
import { AlertTriangleIcon, MoonIcon, SkipForwardIcon, SparklesIcon, WrenchIcon } from 'lucide-react';
import { discrepancies, housekeepingRows } from '../../data/hotelStatus';
import { hkStateStyles } from '../../data/worksheet';
import { Panel, LinkCount } from './Panel';

type HousekeepingStatusPanelProps = {onOpen: (label: string, count: number) => void;};

/* Dots follow the system HK palette (Inspected / Clean / Dirty). */
const dots: Record<string, string> = {
  'Inspected Rooms': hkStateStyles.Inspected.dot,
  'Clear Rooms': hkStateStyles.Clean.dot,
  'Dirty Rooms': hkStateStyles.Dirty.dot
};

const discrepancyIcons: Record<string, typeof MoonIcon> = {
  'Discrepancy Skip': SkipForwardIcon,
  'Discrepancy Sleep': MoonIcon
};

/* Same tones as the Worksheet discrepancy chips: Sleep rose, Skip/Keep purple. */
const discrepancyTone: Record<string, {row: string;icon: string;text: string;}> = {
  'Discrepancy Sleep': { row: 'bg-rose-50 ring-rose-200', icon: 'text-rose-600', text: 'text-rose-700' },
  'Discrepancy Skip': { row: 'bg-purple-50 ring-purple-200', icon: 'text-purple-600', text: 'text-purple-700' }
};

/** House Keeping · Occupied (opens rooms) · Vacant, then the two discrepancy controls. */
export function HousekeepingStatusPanel({ onOpen }: HousekeepingStatusPanelProps) {
  const barRows = housekeepingRows.filter((row) => row.clickable);
  const sum = barRows.reduce((acc, row) => acc + row.occupied + (row.vacant ?? 0), 0);

  return (
    <Panel title="House Keeping" subtitle="Occupied vs vacant rooms by cleaning status" icon={SparklesIcon}>
      <div className="flex h-full flex-col">
        <div className="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
          {barRows.map((row) =>
          <span
            key={row.label}
            className={`h-full ${dots[row.label]}`}
            style={{ width: `${(row.occupied + (row.vacant ?? 0)) / sum * 100}%` }} />

          )}
        </div>

        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_3.75rem_2.75rem] items-center gap-x-2 border-b border-slate-100 pb-1.5 text-right text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">
          <span className="text-left">Status</span>
          <span>Occupied</span>
          <span>Vacant</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {housekeepingRows.map((row) =>
          <li key={row.label} className="grid grid-cols-[minmax(0,1fr)_3.75rem_2.75rem] items-center gap-x-2 py-1.5">
              <span className="flex min-w-0 items-center gap-2">
                {row.clickable ?
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dots[row.label]}`} aria-hidden="true" /> :

              <WrenchIcon className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
              }
                <span className="truncate text-[12.5px] text-ink">{row.label}</span>
              </span>
              <span className="flex justify-end">
                {row.clickable ?
              <LinkCount value={row.occupied} label={`${row.label} (Occupied)`} onClick={() => onOpen(row.label, row.occupied)} /> :

              <span className="pr-1 text-[12.5px] font-bold tabular-nums text-ink">{row.occupied}</span>
              }
              </span>
              <span className="text-right text-[12.5px] tabular-nums text-ink-muted">{row.vacant ?? ''}</span>
            </li>
          )}
        </ul>

        {/* Room discrepancy rows — same red marker used for Sleep / Keep in Room Map and Worksheet. */}
        <h3 className="mt-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-muted">
          <AlertTriangleIcon className="h-3 w-3 text-rose-500" aria-hidden="true" />
          Room discrepancy
        </h3>
        <ul className="mt-1.5 space-y-1.5">
          {discrepancies.map((item) => {
            const Icon = discrepancyIcons[item.label] ?? AlertTriangleIcon;
            const tone = discrepancyTone[item.label] ?? discrepancyTone['Discrepancy Sleep'];
            return (
              <li key={item.label} className={`grid grid-cols-[minmax(0,1fr)_3.75rem_2.75rem] items-center gap-x-2 rounded-lg px-2 py-1.5 ring-1 ${tone.row}`}>
                <span className="flex min-w-0 items-center gap-2">
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white ${tone.icon}`}>
                    <Icon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className={`truncate text-[12.5px] font-semibold ${tone.text}`}>{item.label}</span>
                </span>
                <span className="flex justify-end">
                  <LinkCount value={item.value} label={item.label} onClick={() => onOpen(item.label, item.value)} />
                </span>
                <span />
              </li>);

          })}
        </ul>
      </div>
    </Panel>);

}
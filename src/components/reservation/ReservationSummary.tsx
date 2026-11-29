import React from 'react';
import {
  SmartphoneIcon,
  LogInIcon,
  UserSquareIcon,
  CircleCheckIcon,
  LogOutIcon,
  DoorClosedIcon,
  CircleXIcon,
  ListIcon } from
'lucide-react';
import type { SummaryStat } from '../../data/reservations';

/* Arriving / Due Out / In House use the same icons as the Room Map guest status. */
const statIcon: Record<string, React.ComponentType<{className?: string;strokeWidth?: number;}>> = {
  smartphone: SmartphoneIcon,
  arriving: LogInIcon,
  dueOut: LogOutIcon,
  inHouse: UserSquareIcon,
  checkIn: CircleCheckIcon,
  checkOut: DoorClosedIcon,
  cancel: CircleXIcon,
  total: ListIcon
};

type ReservationSummaryProps = {
  stats: SummaryStat[];
  active: string;
  onSelect: (key: string) => void;
};

/** Front-office triage counters. Checkin Online leads; Total Results closes the row. */
export function ReservationSummary({ stats, active, onSelect }: ReservationSummaryProps) {
  return (
    <ul className="scroll-none flex shrink-0 gap-2 overflow-x-auto xl:grid xl:grid-cols-8 xl:overflow-visible">
      {stats.map((stat) => {
        const Icon = statIcon[stat.icon] ?? ListIcon;
        const isActive = active === stat.key;
        return (
          <li key={stat.key} className="w-[8.5rem] shrink-0 xl:w-auto">
            <button
              type="button"
              onClick={() => onSelect(stat.key)}
              aria-pressed={isActive}
              className={`flex w-full flex-col gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors duration-150 ease-out ${
              isActive ?
              'border-brand bg-brand-50 ring-1 ring-brand-200' :
              'border-slate-200 bg-white hover:border-brand-300'}`
              }>
              
              <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                {stat.label}
              </span>
              <span className="flex items-center gap-2">
                <Icon className={`h-4 w-4 shrink-0 ${stat.tone}`} strokeWidth={1.8} aria-hidden="true" />
                <span className="text-xl font-bold leading-none tabular-nums text-ink">{stat.value}</span>
              </span>
            </button>
          </li>);

      })}
    </ul>);

}
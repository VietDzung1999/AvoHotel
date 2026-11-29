import React from 'react';
import { LayoutListIcon, ClockIcon, LoaderIcon, BellDotIcon, AlertTriangleIcon, BanIcon } from 'lucide-react';

type SummaryCard = {label: string;status: string;count: number;tone: string;};

const cardIcon: Record<string, React.ComponentType<{className?: string;strokeWidth?: number;}>> = {
  All: LayoutListIcon,
  Requested: ClockIcon,
  'In Processing': LoaderIcon,
  Completed: BellDotIcon,
  Findings: AlertTriangleIcon,
  Cancelled: BanIcon
};

/** Status filter chips shared by the cashier queue and the housekeeping task list. */
export function SummaryCards({
  cards,
  active,
  onSelect




}: {cards: SummaryCard[];active: string;onSelect: (status: string) => void;}) {
  return (
    <ul className="grid shrink-0 grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2">
      {cards.map((card) => {
        const isActive = active === card.status;
        const Icon = cardIcon[card.status] ?? LayoutListIcon;
        return (
          <li key={card.label}>
            <button
              type="button"
              onClick={() => onSelect(card.status)}
              aria-pressed={isActive}
              title={card.label}
              className={`flex w-full items-center gap-1.5 rounded-lg border bg-white px-2 py-1 text-left transition-colors ${
              isActive ? 'border-brand ring-1 ring-brand-200' : 'border-slate-200 hover:border-brand-200'}`
              }>
              
              <Icon className={`h-3.5 w-3.5 shrink-0 ${card.tone}`} strokeWidth={1.8} aria-hidden="true" />
              <span className={`text-[15px] font-semibold tabular-nums ${card.tone}`}>{card.count}</span>
              <span className="min-w-0 truncate text-[10px] text-ink-muted">{card.label}</span>
            </button>
          </li>);

      })}
    </ul>);

}
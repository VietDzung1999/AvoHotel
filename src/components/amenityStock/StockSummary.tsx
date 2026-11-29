import React from 'react';
import type { StockStatus } from '../../data/amenityStock';
import { statusDot } from './StockStatusChip';

type StockSummaryProps = {
  total: number;
  counts: Record<StockStatus, number>;
  /** null means "all items". */
  active: StockStatus | null;
  onSelect: (status: StockStatus | null) => void;
};

const riskOrder: StockStatus[] = ['Safety', 'Low', 'Out of Stock'];

/**
 * Compact status counters. Total is the neutral anchor and doubles as
 * "clear filter"; the three statuses carry the colour housekeeping acts on.
 */
export function StockSummary({ total, counts, active, onSelect }: StockSummaryProps) {
  return (
    <ul className="grid shrink-0 grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
      <li className="sm:w-40">
        <button
          type="button"
          onClick={() => onSelect(null)}
          aria-pressed={active === null}
          className={`flex h-9 w-full items-center gap-2 rounded-lg border bg-white px-2.5 text-left transition-colors ${
          active === null ? 'border-brand ring-1 ring-brand-200' : 'border-slate-200 hover:border-brand-200'}`
          }>
          
          <span className="text-[15px] font-bold leading-none tabular-nums text-ink">{total}</span>
          <span className="truncate text-[10px] font-medium uppercase tracking-wide text-ink-muted">Total items</span>
        </button>
      </li>
      {riskOrder.map((status) => {
        const isActive = active === status;
        return (
          <li key={status} className="sm:w-40">
            <button
              type="button"
              onClick={() => onSelect(isActive ? null : status)}
              aria-pressed={isActive}
              className={`flex h-9 w-full items-center gap-2 rounded-lg border bg-white px-2.5 text-left transition-colors ${
              isActive ? 'border-brand ring-1 ring-brand-200' : 'border-slate-200 hover:border-brand-200'}`
              }>
              
              <span className={`h-2 w-2 shrink-0 rounded-full ${statusDot[status]}`} aria-hidden="true" />
              <span className="text-[15px] font-bold leading-none tabular-nums text-ink">{counts[status]}</span>
              <span className="truncate text-[10px] font-medium uppercase tracking-wide text-ink-muted">{status}</span>
            </button>
          </li>);

      })}
    </ul>);

}
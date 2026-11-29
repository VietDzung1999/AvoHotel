import React from 'react';
import { ChevronRightIcon, PackageSearchIcon } from 'lucide-react';
import {
  adjustedQty,
  closingStock,
  currentStock,
  returnedQty,
  stockStatus,
  type StockItem } from
'../../data/amenityStock';
import { StockStatusChip } from './StockStatusChip';

type StockCardListProps = {
  items: StockItem[];
  selectedCode: string | null;
  onSelect: (item: StockItem) => void;
};

const num = (value: number) => value.toLocaleString('en-US');
const signed = (value: number) => value === 0 ? '—' : `${value > 0 ? '+' : ''}${num(value)}`;

/** Mobile presentation: one tappable card per item, opening the detail drawer. */
export function StockCardList({ items, selectedCode, onSelect }: StockCardListProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-1.5 px-4 py-12 text-center">
        <PackageSearchIcon className="h-7 w-7 text-ink-faint" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">No stock items match</p>
        <p className="text-xs text-ink-muted">Try a different search term or clear the filters.</p>
      </div>);

  }

  return (
    <ul className="scroll-thin min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2">
      {items.map((item) => {
        const status = stockStatus(item);
        return (
          <li key={item.code}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              className={`w-full rounded-xl border bg-white px-3 py-2.5 text-left transition-colors ${
              selectedCode === item.code ? 'border-brand ring-1 ring-brand-200' : 'border-slate-200'}`
              }>
              
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold text-ink">{item.name}</p>
                  <p className="mt-0.5 truncate text-[11px] tabular-nums text-ink-faint">
                    {item.code} · {item.category} · {item.store}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p
                    className={`text-[18px] font-bold leading-none tabular-nums ${
                    status === 'Out of Stock' ? 'text-rose-600' : 'text-ink'}`
                    }>
                    
                    {num(currentStock(item))}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-wide text-ink-faint">{item.unit}</p>
                </div>
                <ChevronRightIcon className="mt-1 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
              </div>

              <dl className="mt-2 grid grid-cols-4 gap-x-3 border-t border-slate-100 pt-2">
                <Cell label="Opening" value={num(item.opening)} />
                <Cell label="Received" value={signed(item.received)} tone="text-emerald-700" />
                <Cell label="Issued" value={num(item.issued)} />
                <Cell label="Closing" value={num(closingStock(item))} />
                <Cell label="Returned" value={signed(returnedQty(item))} tone="text-emerald-700" />
                <Cell
                  label="Adjusted"
                  value={signed(adjustedQty(item))}
                  tone={adjustedQty(item) < 0 ? 'text-rose-600' : 'text-emerald-700'} />
                
              </dl>

              <div className="mt-2 flex items-center justify-between">
                <StockStatusChip status={status} />
                <span className="text-[11px] font-semibold text-brand">View detail</span>
              </div>
            </button>
          </li>);

      })}
    </ul>);

}

function Cell({ label, value, tone = 'text-ink' }: {label: string;value: string;tone?: string;}) {
  return (
    <div className="min-w-0">
      <dt className="truncate text-[10px] uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className={`truncate text-[12px] font-semibold tabular-nums ${tone}`}>{value}</dd>
    </div>);

}
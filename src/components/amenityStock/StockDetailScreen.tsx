import React from 'react';
import { ArrowLeftIcon, PackageSearchIcon } from 'lucide-react';
import { stockStatus, type StockItem } from '../../data/amenityStock';
import { StockStatusChip } from './StockStatusChip';
import { StockItemDetail } from './StockItemDetail';

type StockDetailScreenProps = {
  item: StockItem | null;
  onBack: () => void;
  onOpenMovements: () => void;
};

/** Screen 2 — the full-page form of the item detail opened from Inventory. */
export function StockDetailScreen({ item, onBack, onOpenMovements }: StockDetailScreenProps) {
  if (!item) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
        <PackageSearchIcon className="h-8 w-8 text-ink-faint" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">No item selected</p>
        <p className="max-w-sm text-xs text-ink-muted">
          Stock Detail opens from the Inventory list. Select an item there to see its full history.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-1 h-9 rounded-lg bg-brand px-3 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600">
          
          Go to Inventory
        </button>
      </div>);

  }

  return (
    <div className="scroll-thin h-full overflow-y-auto px-2.5 py-3 sm:px-5 sm:py-4">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-300 bg-white">
        <header className="border-b border-slate-200 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand transition-colors hover:text-brand-700">
              
              <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
              Inventory
            </button>
            <button
              type="button"
              onClick={onOpenMovements}
              className="text-[11px] font-semibold text-brand transition-colors hover:text-brand-700">
              
              Full audit trail
            </button>
          </div>
          <div className="mt-2 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="truncate text-[15px] font-bold text-ink">{item.name}</h1>
              <p className="mt-0.5 truncate text-[11.5px] text-ink-muted">
                {item.code} · {item.category} · {item.unit}
              </p>
            </div>
            <StockStatusChip status={stockStatus(item)} />
          </div>
        </header>
        <StockItemDetail item={item} />
      </div>
    </div>);

}
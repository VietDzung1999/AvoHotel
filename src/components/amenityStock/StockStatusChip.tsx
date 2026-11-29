import React from 'react';
import type { StockStatus } from '../../data/amenityStock';

/** Text colour per stock status — also used for the Current quantity so both read together. */
export const statusText: Record<StockStatus, string> = {
  Safety: 'text-emerald-700',
  Low: 'text-amber-600',
  'Out of Stock': 'text-rose-600'
};

export const statusDot: Record<StockStatus, string> = {
  Safety: 'bg-emerald-500',
  Low: 'bg-amber-500',
  'Out of Stock': 'bg-rose-500'
};

/** Plain coloured status label shared by the table rows, cards and the item drawer. */
export function StockStatusChip({ status }: {status: StockStatus;}) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold ${statusText[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} aria-hidden="true" />
      {status}
    </span>);

}
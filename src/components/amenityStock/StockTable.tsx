import React from 'react';
import { PackageSearchIcon } from 'lucide-react';
import {
  adjustedQty,
  closingStock,
  currentStock,
  returnedQty,
  stockStatus,
  type StockItem } from
'../../data/amenityStock';
import { StockStatusChip, statusText } from './StockStatusChip';

type StockTableProps = {
  items: StockItem[];
  selectedCode: string | null;
  onSelect: (item: StockItem) => void;
};

const num = (value: number) => value.toLocaleString('en-US');
const signed = (value: number) => value === 0 ? '—' : `${value > 0 ? '+' : ''}${num(value)}`;

const headCell =
'whitespace-nowrap border-b-2 border-brand-300 bg-brand-100 px-2.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-brand-800';
/** Columns that only earn their space on a wide laptop. */
const wideCol = 'hidden xl:table-cell';
const widestCol = 'hidden 2xl:table-cell';

/** The inventory list. Selecting a row opens the item detail drawer. */
export function StockTable({ items, selectedCode, onSelect }: StockTableProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-1.5 px-4 py-12 text-center">
        <PackageSearchIcon className="h-7 w-7 text-ink-faint" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">No stock items match</p>
        <p className="text-xs text-ink-muted">Try a different search term or clear the filters.</p>
      </div>);

  }

  return (
    <div className="scroll-thin min-h-0 flex-1 overflow-auto">
      <table className="w-full border-collapse text-left">
        <thead className="sticky top-0 z-10">
          <tr>
            <th scope="col" className={headCell}>
              Item
            </th>
            <th scope="col" className={`${headCell} ${wideCol}`}>
              Code
            </th>
            <th scope="col" className={headCell}>
              Category
            </th>
            <th scope="col" className={`${headCell} ${wideCol}`}>
              Unit
            </th>
            <th scope="col" className={`${headCell} ${wideCol} text-right`}>
              Opening
            </th>
            <th scope="col" className={`${headCell} text-right`}>
              Received
            </th>
            <th scope="col" className={`${headCell} text-right`}>
              Issued
            </th>
            <th scope="col" className={`${headCell} ${widestCol} text-right`}>
              Returned
            </th>
            <th scope="col" className={`${headCell} ${widestCol} text-right`}>
              Adjusted
            </th>
            <th scope="col" className={`${headCell} text-right`}>
              Closing
            </th>
            <th scope="col" className={`${headCell} text-right`}>
              Current
            </th>
            <th scope="col" className={headCell}>
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const status = stockStatus(item);
            const isSelected = selectedCode === item.code;
            const adjusted = adjustedQty(item);
            return (
              <tr
                key={item.code}
                onClick={() => onSelect(item)}
                aria-selected={isSelected}
                className={`cursor-pointer border-b border-slate-100 transition-colors ${
                isSelected ? 'bg-brand-100' : 'bg-white even:bg-brand-50/40 hover:bg-brand-50'}`
                }>
                
                <td className="px-2.5 py-1.5">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect(item);
                    }}
                    className="block max-w-[15rem] truncate text-left text-[13px] font-semibold text-ink transition-colors hover:text-brand">
                    
                    {item.name}
                  </button>
                  <span className="block text-[11px] tabular-nums text-ink-faint xl:hidden">{item.code}</span>
                </td>
                <td className={`whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted ${wideCol}`}>
                  {item.code}
                </td>
                <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] text-ink-muted">{item.category}</td>
                <td className={`whitespace-nowrap px-2.5 py-1.5 text-[12px] text-ink-muted ${wideCol}`}>{item.unit}</td>
                <td className={`px-2.5 py-1.5 text-right text-[13px] tabular-nums text-ink ${wideCol}`}>
                  {num(item.opening)}
                </td>
                <td className="px-2.5 py-1.5 text-right text-[13px] tabular-nums text-emerald-700">
                  {signed(item.received)}
                </td>
                <td className="px-2.5 py-1.5 text-right text-[13px] tabular-nums text-ink">{num(item.issued)}</td>
                <td className={`px-2.5 py-1.5 text-right text-[13px] tabular-nums text-emerald-700 ${widestCol}`}>
                  {signed(returnedQty(item))}
                </td>
                <td
                  className={`px-2.5 py-1.5 text-right text-[13px] tabular-nums ${widestCol} ${
                  adjusted < 0 ? 'text-rose-600' : 'text-emerald-700'}`
                  }>
                  
                  {signed(adjusted)}
                </td>
                <td className="px-2.5 py-1.5 text-right text-[13px] tabular-nums text-ink">{num(closingStock(item))}</td>
                <td className="whitespace-nowrap px-2.5 py-1.5 text-right">
                  <span className={`text-[14px] font-bold tabular-nums ${statusText[status]}`}>
                    {num(currentStock(item))}
                  </span>
                  <span className="ml-1 text-[11px] text-ink-faint xl:hidden">{item.unit}</span>
                </td>
                <td className="px-2.5 py-1.5">
                  <StockStatusChip status={status} />
                </td>
              </tr>);

          })}
        </tbody>
      </table>
    </div>);

}
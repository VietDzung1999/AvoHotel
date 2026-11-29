import React from 'react';
import { CalendarXIcon, ChevronRightIcon } from 'lucide-react';

export type StayColumn<T> = {key: string;label: string;align?: 'left' | 'right' | 'center';render: (row: T) => React.ReactNode;};

type StayTableProps<T> = {
  rows: T[];
  columns: StayColumn<T>[];
  emptyText: string;
  rowKey: (row: T) => string;
  /** Opens the booking detail for a row. */
  onRowClick?: (row: T) => void;
  /** Rendered inside <tfoot>, e.g. a totals row. */
  footer?: React.ReactNode;
};

const alignClass = { left: 'text-left', right: 'text-right', center: 'text-center' };

/** Future / History table — sticky brand-tinted header like the other AVO tables; rows open the booking. */
export function StayTable<T>({ rows, columns, emptyText, rowKey, onRowClick, footer }: StayTableProps<T>) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
        <CalendarXIcon className="h-6 w-6 text-ink-faint" aria-hidden="true" />
        <p className="mt-2 text-[12.5px] text-ink-muted">{emptyText}</p>
      </div>);

  }
  return (
    <div className="scroll-thin overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[680px] border-separate border-spacing-0 text-[12px]">
        <thead>
          <tr>
            {columns.map((column) =>
            <th
              key={column.key}
              scope="col"
              className={`whitespace-nowrap border-b border-brand-100 bg-brand-50 px-3 py-2 text-[11px] font-semibold text-brand-700 ${alignClass[column.align ?? 'left']}`}>
              
                {column.label}
              </th>
            )}
            {onRowClick && <th scope="col" className="w-8 border-b border-brand-100 bg-brand-50" aria-label="Open" />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) =>
          <tr
            key={rowKey(row)}
            tabIndex={onRowClick ? 0 : undefined}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
            onKeyDown={
            onRowClick ?
            (event) => {
              if (event.key === 'Enter') onRowClick(row);
            } :
            undefined
            }
            title={onRowClick ? 'Open booking detail' : undefined}
            className={`group transition-colors duration-150 ${
            onRowClick ? 'cursor-pointer hover:bg-brand-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand' : 'hover:bg-slate-50'}`
            }>
            
              {columns.map((column) =>
            <td
              key={column.key}
              className={`whitespace-nowrap border-b border-slate-200 px-3 py-2 tabular-nums text-ink ${alignClass[column.align ?? 'left']}`}>
              
                  {column.render(row)}
                </td>
            )}
              {onRowClick &&
            <td className="border-b border-slate-200 pr-2 text-right">
                  <ChevronRightIcon className="inline h-4 w-4 text-ink-faint transition-colors group-hover:text-brand" aria-hidden="true" />
                </td>
            }
            </tr>
          )}
        </tbody>
        {footer && <tfoot>{footer}</tfoot>}
      </table>
    </div>);

}
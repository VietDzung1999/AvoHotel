import React from 'react';

export type TableColumn = {
  key: string;
  label: string;
  width: string;
};

type DataTableShellProps = {
  columns: TableColumn[];
  minWidth?: string;
  maxHeight?: string;
  /** Tighter rows and smaller type, for tables that must fit without scrolling. */
  dense?: boolean;
  children: React.ReactNode;
};

/** Table with a pinned header and a hairline-scrolling body, used inside the form panels. */
export function DataTableShell({
  columns,
  minWidth = '720px',
  maxHeight = '18rem',
  dense = false,
  children
}: DataTableShellProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <div className="scroll-hairline overflow-auto" style={{ maxHeight }}>
        <table className="w-full border-collapse text-left" style={{ minWidth }}>
          <thead className="sticky top-0 z-10">
            <tr>
              {columns.map((column) =>
              <th
                key={column.key}
                scope="col"
                className={`bg-brand-50 font-semibold uppercase tracking-wider text-brand-700 shadow-[inset_0_-1px_0_0_#d8eef7] ${
                dense ? 'px-2 py-1.5 text-[9px]' : 'px-2.5 py-2 text-[10px]'}`
                }
                style={{ width: column.width }}>
                
                  {column.label}
                </th>
              )}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>);

}

export const cellInputClass =
'h-9 w-full rounded-lg border border-transparent bg-transparent px-2 text-sm text-ink placeholder:text-ink-faint hover:border-slate-200 focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100';
import React, { useMemo, useState } from 'react';
import { SearchIcon, SearchXIcon } from 'lucide-react';
import { DateRangePicker, type DateRange } from '../DateRangePicker';
import { SectionCard } from './SectionCard';
import { formatVndAmount, type MinibarLine } from '../../data/hkPosting';

type MinibarDetailTableProps = {
  lines: MinibarLine[];
  /** Undefined until a booking is picked; the table still renders its columns. */
  room?: string;
  highlightPostId?: string;
  className?: string;
};

/** Parses "dd/mm/yyyy hh:mm:ss AM" into a comparable date. */
function parsePostTime(value: string) {
  const [datePart] = value.split(' ');
  const [day, month, year] = datePart.split('/').map(Number);
  return new Date(year, month - 1, day);
}

export function MinibarDetailTable({ lines, room, highlightPostId, className = '' }: MinibarDetailTableProps) {
  const [term, setTerm] = useState('');
  const [range, setRange] = useState<DateRange>({ from: '', to: '' });

  const filtered = useMemo(() => {
    const keyword = term.trim().toLowerCase();
    const fromDate = range.from ? new Date(range.from) : null;
    const toDate = range.to ? new Date(range.to) : null;
    return lines.filter((line) => {
      const matchesTerm =
      !keyword ||
      line.itemName.toLowerCase().includes(keyword) ||
      line.itemCode.toLowerCase().includes(keyword) ||
      line.postId.toLowerCase().includes(keyword);
      const posted = parsePostTime(line.postTime);
      const matchesFrom = !fromDate || posted >= fromDate;
      const matchesTo = !toDate || posted <= toDate;
      return matchesTerm && matchesFrom && matchesTo;
    });
  }, [lines, term, range]);

  return (
    <SectionCard
      title="Minibar Detail"
      className={className}
      actions={
      <div className="ml-auto flex flex-wrap items-center justify-end gap-1.5">
          <label className="relative w-40">
            <span className="sr-only">Search minibar item name or code</span>
            <SearchIcon
            className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
            aria-hidden="true" />
          
            <input
            type="text"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Item name or code"
            disabled={!room}
            className="h-8 w-full rounded-lg border border-slate-200 bg-white pl-7 pr-2 text-[11px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-slate-50" />
          
          </label>
          <DateRangePicker
          value={range}
          onChange={setRange}
          ariaLabel="Filter postings by date range"
          compact
          className="w-44" />
        
          {(term || range.from || range.to) &&
        <button
          type="button"
          onClick={() => {
            setTerm('');
            setRange({ from: '', to: '' });
          }}
          className="rounded-lg px-1.5 py-1 text-[11px] font-semibold text-brand transition-colors duration-150 ease-out hover:bg-brand-50">
          
              Clear
            </button>
        }
        </div>
      }>
      
      <div className="scroll-thin min-h-0 flex-1 overflow-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="sticky top-0 z-10">
            <tr className="bg-brand-100">
              {['Item Code', 'Item Name', 'Qty', 'Price', 'Amount', 'PostID', 'Post Time'].map((label) =>
              <th
                key={label}
                scope="col"
                className="whitespace-nowrap border-b-2 border-brand-300 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-brand-800">
                
                  {label}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ?
            <tr>
                <td colSpan={7} className="px-4 py-8 text-center">
                  <SearchXIcon className="mx-auto mb-1.5 h-6 w-6 text-ink-faint" strokeWidth={1.5} aria-hidden="true" />
                  <span className="block text-xs text-ink-muted">
                    {!room ?
                  'Select a booking to see the room’s full minibar posting history.' :
                  'No minibar item matches this filter.'}
                  </span>
                </td>
              </tr> :

            filtered.map((line) =>
            <tr
              key={line.id}
              className={`border-b border-slate-300 ${
              highlightPostId && line.postSlipId === highlightPostId ? 'bg-brand-50' : 'bg-white'}`
              }>
              
                  <td className="whitespace-nowrap px-3 py-1.5 text-[13px] font-medium text-ink">{line.itemCode}</td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-[13px] text-ink">{line.itemName}</td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-[13px] tabular-nums text-ink">{line.qty}</td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-[13px] tabular-nums text-ink-muted">
                    {formatVndAmount(line.price)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-[13px] font-semibold tabular-nums text-ink">
                    {formatVndAmount(line.qty * line.price)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                      {line.postId}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-[13px] tabular-nums text-ink-muted">
                    {line.postTime}
                  </td>
                </tr>
            )
            }
          </tbody>
        </table>
      </div>
    </SectionCard>);

}
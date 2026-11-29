import React, { useMemo, useState } from 'react';
import { SearchIcon } from 'lucide-react';
import {
  adjustedQty,
  closingStock,
  currentStock,
  itemAdjustments,
  itemMovements,
  itemUsage,
  returnedQty,
  stockStatus,
  type StockItem } from
'../../data/amenityStock';
import { StockStatusChip, statusText } from './StockStatusChip';

const num = (value: number) => value.toLocaleString('en-US');
const signed = (value: number) => `${value > 0 ? '+' : ''}${num(value)}`;
/** Same colour rule as the Inventory table: gains green, reductions red, zero muted. */
const qtyTone = (value: number) =>
value > 0 ? 'text-emerald-700' : value < 0 ? 'text-rose-600' : 'text-ink-faint';

type Tab = 'movement' | 'usage' | 'adjustment';

const tabs: {key: Tab;label: string;}[] = [
{ key: 'movement', label: 'Movement' },
{ key: 'usage', label: 'Usage' },
{ key: 'adjustment', label: 'Adjustment' }];


const control =
'h-8 rounded-lg border border-slate-200 bg-white px-2 text-[12px] text-ink transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100';

/** Shared item detail body: information, balances and the three history tabs. */
export function StockItemDetail({ item }: {item: StockItem;}) {
  const [tab, setTab] = useState<Tab>('movement');
  const [type, setType] = useState('All types');
  const [user, setUser] = useState('All users');
  const [day, setDay] = useState('All dates');
  const [query, setQuery] = useState('');

  const movements = useMemo(() => itemMovements(item), [item]);
  const usage = useMemo(() => itemUsage(item), [item]);
  const adjustments = useMemo(() => itemAdjustments(item), [item]);

  const types = ['All types', ...Array.from(new Set(movements.map((row) => row.type)))];
  const users = ['All users', ...Array.from(new Set(movements.map((row) => row.user)))];
  const days = ['All dates', ...Array.from(new Set(movements.map((row) => row.datetime.split(',')[0])))];

  const visibleMovements = movements.filter((row) => {
    if (type !== 'All types' && row.type !== type) return false;
    if (user !== 'All users' && row.user !== user) return false;
    if (day !== 'All dates' && !row.datetime.startsWith(day)) return false;
    const term = query.trim().toLowerCase();
    if (term && !row.reference.toLowerCase().includes(term) && !row.type.toLowerCase().includes(term)) return false;
    return true;
  });

  const status = stockStatus(item);
  const closing = closingStock(item);
  const current = currentStock(item);

  return (
    <div className="flex min-h-full min-w-0 flex-1 flex-col">
      <section aria-labelledby="item-information" className="border-b border-slate-200 px-4 py-3">
        <h3 id="item-information" className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
          Item information
        </h3>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
          <Field label="Item name" value={item.name} />
          <Field label="Item code" value={item.code} />
          <Field label="Category" value={item.category} />
          <Field label="Unit" value={item.unit} />
          <Field label="Location" value={item.store} />
          <Field label="Min level" value={`${num(item.parLevel)} ${item.unit}`} />
        </dl>
      </section>

      <section aria-labelledby="stock-summary" className="border-b border-slate-200 px-4 py-3">
        <h3 id="stock-summary" className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
          Stock summary
        </h3>
        <dl className="grid grid-cols-5 gap-2">
          <Figure label="Opening" value={num(item.opening)} />
          <Figure label="Received" value={signed(item.received)} tone="text-emerald-700" />
          <Figure label="Issued" value={signed(-item.issued)} tone="text-ink" />
          <Figure label="Returned" value={signed(returnedQty(item))} tone="text-emerald-700" />
          <Figure
            label="Adjusted"
            value={signed(adjustedQty(item))}
            tone={adjustedQty(item) < 0 ? 'text-rose-600' : 'text-emerald-700'} />
          
        </dl>
        <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2">
          <span className="text-[12px] font-semibold text-ink-muted">Closing</span>
          <span className="text-[15px] font-bold tabular-nums text-ink">{num(closing)}</span>
        </div>
      </section>

      <section aria-labelledby="current-stock" className="border-b border-slate-200 bg-slate-50 px-4 py-3">
        <h3 id="current-stock" className="text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
          Current stock
        </h3>
        <div className="mt-1 flex items-end justify-between gap-3">
          <p className={`text-2xl font-bold leading-none tabular-nums ${statusText[status]}`}>
            {num(current)}
            <span className="ml-1 text-[13px] font-medium text-ink-muted">{item.unit}</span>
          </p>
          <StockStatusChip status={status} />
        </div>
      </section>

      <div className="border-b border-slate-200 px-2">
        <div role="tablist" aria-label="Item history" className="flex gap-1">
          {tabs.map((entry) => {
            const isActive = tab === entry.key;
            return (
              <button
                key={entry.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTab(entry.key)}
                className={`relative px-3 py-2.5 text-[12.5px] font-semibold transition-colors ${
                isActive ? 'text-brand' : 'text-ink-muted hover:text-ink'}`
                }>
                
                {entry.label}
                {isActive && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand" />}
              </button>);

          })}
        </div>
      </div>

      {tab === 'movement' &&
      <section aria-label="Movement history" className="flex flex-1 flex-col px-4 py-3">
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <label className="sr-only" htmlFor="movement-day">
              Date
            </label>
            <select id="movement-day" value={day} onChange={(event) => setDay(event.target.value)} className={control}>
              {days.map((option) =>
            <option key={option}>{option}</option>
            )}
            </select>
            <label className="sr-only" htmlFor="movement-type">
              Transaction type
            </label>
            <select
            id="movement-type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className={control}>
            
              {types.map((option) =>
            <option key={option}>{option}</option>
            )}
            </select>
            <label className="sr-only" htmlFor="movement-user">
              User
            </label>
            <select
            id="movement-user"
            value={user}
            onChange={(event) => setUser(event.target.value)}
            className={control}>
            
              {users.map((option) =>
            <option key={option}>{option}</option>
            )}
            </select>
            <div className="relative ml-auto min-w-0 flex-1 sm:max-w-[11rem]">
              <SearchIcon
              className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
              aria-hidden="true" />
            
              <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search reference"
              aria-label="Search movement reference"
              className={`${control} w-full pl-7`} />
            
            </div>
          </div>

          <Table
          head={['Date & time', 'Type', 'Reference', 'From', 'To', 'Qty', 'User']}
          align={['text-left', 'text-left', 'text-left', 'text-left', 'text-left', 'text-right', 'text-left']}
          empty={visibleMovements.length === 0}>
          
            {visibleMovements.map((row) =>
          <tr key={row.id} className="border-b border-slate-100 last:border-0">
                <Td className="whitespace-nowrap text-ink-muted">{row.datetime}</Td>
                <Td className="whitespace-nowrap font-semibold text-ink">{row.type}</Td>
                <Td className="whitespace-nowrap tabular-nums text-ink-muted">{row.reference}</Td>
                <Td className="whitespace-nowrap text-ink-muted">{row.from}</Td>
                <Td className="whitespace-nowrap text-ink-muted">{row.to}</Td>
                <Td
              className={`whitespace-nowrap text-right tabular-nums ${
              row.type === 'Receiving' || row.type === 'Return' ? qtyTone(1) : 'text-ink'}`
              }>
              
                  {row.type === 'Receiving' || row.type === 'Return' ? '+' : '−'}
                  {num(row.quantity)}
                </Td>
                <Td className="whitespace-nowrap text-ink-muted">{row.user}</Td>
              </tr>
          )}
          </Table>
        </section>
      }

      {tab === 'usage' &&
      <section aria-label="Usage" className="flex flex-1 flex-col px-4 py-3">
          <Table head={['Location', 'Room type', 'Shift', 'Expected', 'Actual', 'Variance']} empty={false}>
            {usage.map((row) => {
            const variance = row.actual - row.expected;
            return (
              <tr key={row.location} className="border-b border-slate-100 last:border-0">
                  <Td className="whitespace-nowrap font-semibold text-ink">{row.location}</Td>
                  <Td className="whitespace-nowrap text-ink-muted">{row.roomType}</Td>
                  <Td className="whitespace-nowrap text-ink-muted">{row.shift}</Td>
                  <Td className={`whitespace-nowrap tabular-nums ${qtyTone(row.expected)}`}>{num(row.expected)}</Td>
                  <Td className={`whitespace-nowrap tabular-nums ${qtyTone(row.actual)}`}>{num(row.actual)}</Td>
                  <Td className={`whitespace-nowrap tabular-nums ${qtyTone(variance)}`}>
                    {signed(variance)}
                  </Td>
                </tr>);

          })}
          </Table>
          <p className="mt-2 text-[11px] text-ink-muted">
            Usage is recorded at the destination. It never reduces the source warehouse a second time.
          </p>
        </section>
      }

      {tab === 'adjustment' &&
      <section aria-label="Adjustment history" className="flex flex-1 flex-col px-4 py-3">
          <Table head={['Date', 'Qty', 'Reason', 'Note', 'Approved by']} empty={false}>
            {adjustments.map((row) =>
          <tr key={row.id} className="border-b border-slate-100 last:border-0">
                <Td className="whitespace-nowrap text-ink-muted">{row.date}</Td>
                <Td className={`whitespace-nowrap tabular-nums ${qtyTone(row.quantity)}`}>
                  {signed(row.quantity)}
                </Td>
                <Td className="whitespace-nowrap font-semibold text-ink">{row.reason}</Td>
                <Td className="text-ink-muted">{row.note}</Td>
                <Td className="whitespace-nowrap text-ink-muted">{row.approvedBy}</Td>
              </tr>
          )}
          </Table>
        </section>
      }
    </div>);

}

function Field({ label, value }: {label: string;value: string;}) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] text-ink-faint">{label}</dt>
      <dd className="truncate text-[12.5px] font-semibold text-ink">{value}</dd>
    </div>);

}

function Figure({ label, value, tone = 'text-ink' }: {label: string;value: string;tone?: string;}) {
  return (
    <div className="min-w-0">
      <dt className="truncate text-[10px] font-medium uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className={`mt-0.5 text-[13px] font-semibold tabular-nums ${tone}`}>{value}</dd>
    </div>);

}

function Table({
  head,
  align = [],
  empty,
  children





}: {head: string[];align?: (string | undefined)[];empty: boolean;children: React.ReactNode;}) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-slate-200">
      <div className="scroll-thin flex-1 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              {head.map((label, index) =>
              <th
                key={label}
                scope="col"
                className={`whitespace-nowrap border-b border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted ${
                align[index] ?? 'text-left'}`
                }>
                
                  {label}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {empty ?
            <tr>
                <td colSpan={head.length} className="px-3 py-6 text-center text-[12px] text-ink-muted">
                  No records match these filters.
                </td>
              </tr> :

            children
            }
          </tbody>
        </table>
      </div>
    </div>);

}

function Td({ children, className = '' }: {children: React.ReactNode;className?: string;}) {
  return <td className={`px-2.5 py-1.5 text-[12px] ${className}`}>{children}</td>;
}
import React, { useState } from 'react';
import { ChevronRightIcon, EyeIcon, EyeOffIcon, ReceiptTextIcon } from 'lucide-react';
import type { WorksheetRoom } from '../../data/worksheet';
import { formatVndAmount } from '../../data/hkPosting';

type Tab = 'bills' | 'log';

/** Posted bills and the full posting log of the stay, in one tabbed card. */
export function RoomBillsSection({ room }: {room: WorksheetRoom;}) {
  const [tab, setTab] = useState<Tab>('bills');
  const [openBills, setOpenBills] = useState<string[]>([]);

  const toggleBill = (id: string) =>
  setOpenBills((prev) => prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]);

  const allOpen = room.bills.length > 0 && openBills.length === room.bills.length;
  const billsTotal = room.bills.
  filter((bill) => bill.status === 'Posted').
  reduce((sum, bill) => sum + bill.total, 0);
  const logTotal = room.hkLog.
  filter((entry) => entry.status === 'Posted').
  reduce((sum, entry) => sum + entry.amount, 0);

  return (
    <section aria-label="Posted items" className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-slate-600">Posted items</h3>
        <span className="text-[12px] font-semibold tabular-nums text-ink">
          {formatVndAmount(tab === 'bills' ? billsTotal : logTotal)}
        </span>
      </header>

      <div className="px-2.5 py-2">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Posted items" className="flex gap-1 rounded-lg bg-slate-100 p-1">
            {(
            [
            { key: 'bills', label: `List of item posted (${room.bills.length})` },
            { key: 'log', label: 'History' }] as
            const).
            map((entry) =>
            <button
              key={entry.key}
              type="button"
              role="tab"
              aria-selected={tab === entry.key}
              onClick={() => setTab(entry.key)}
              className={`h-7 rounded-md px-2.5 text-[12px] font-semibold transition-colors ${
              tab === entry.key ? 'bg-white text-brand shadow-sm' : 'text-ink-muted hover:text-ink'}`
              }>
              
                {entry.label}
              </button>
            )}
          </div>
          {tab === 'bills' && room.bills.length > 1 &&
          <button
            type="button"
            onClick={() => setOpenBills(allOpen ? [] : room.bills.map((bill) => bill.id))}
            aria-label={allOpen ? 'Collapse all bills' : 'Expand all bills'}
            title={allOpen ? 'Collapse all bills' : 'Expand all bills'}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-ink-muted transition-colors hover:border-brand-200 hover:text-brand">
            
              {allOpen ?
            <EyeOffIcon className="h-4 w-4" aria-hidden="true" /> :

            <EyeIcon className="h-4 w-4" aria-hidden="true" />
            }
            </button>
          }
        </div>

        {tab === 'bills' ?
        room.bills.length === 0 ?
        <p className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-3 text-[12.5px] text-ink-muted">
              <ReceiptTextIcon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
              No bill posted to this room yet.
            </p> :

        <ul className="space-y-1.5">
              {room.bills.map((bill) => {
            const isOpen = openBills.includes(bill.id);
            return (
              <li
                key={bill.id}
                className={`overflow-hidden rounded-lg border transition-colors ${
                isOpen ? 'border-brand-200' : 'border-slate-200'}`
                }>
                
                    <button
                  type="button"
                  onClick={() => toggleBill(bill.id)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left transition-colors ${
                  isOpen ? 'bg-brand-50' : 'hover:bg-slate-50'}`
                  }>
                  
                      <ChevronRightIcon
                    className={`h-4 w-4 shrink-0 text-ink-faint transition-transform duration-150 ${
                    isOpen ? 'rotate-90 text-brand' : ''}`
                    }
                    aria-hidden="true" />
                  
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-[13px] font-bold tabular-nums text-ink">{bill.billNo}</span>
                          <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted ring-1 ring-slate-200">
                            {bill.category}
                          </span>
                          {bill.status === 'Void' &&
                      <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-rose-600">
                              Void
                            </span>
                      }
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-ink-muted">
                          {bill.date} {bill.time} · {bill.lines.length} item{bill.lines.length > 1 ? 's' : ''} ·{' '}
                          {bill.payment} · {bill.by}
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-[13px] font-bold tabular-nums text-ink">
                          {formatVndAmount(bill.total)}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wide text-ink-faint">Total</span>
                      </span>
                    </button>

                    {isOpen &&
                <div className="border-t border-brand-100 px-3 py-2.5">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr>
                              {['Item', 'Qty', 'Price', 'Amount'].map((head, index) =>
                        <th
                          key={head}
                          scope="col"
                          className={`whitespace-nowrap border-b border-slate-200 pb-1 text-[10px] font-semibold uppercase tracking-wider text-ink-faint ${
                          index >= 1 ? 'text-right' : 'text-left'}`
                          }>
                          
                                  {head}
                                </th>
                        )}
                            </tr>
                          </thead>
                          <tbody>
                            {bill.lines.map((line) =>
                      <tr key={line.item} className="border-b border-slate-100 last:border-0">
                                <td className="max-w-[12rem] truncate py-1 pr-2 text-[12px] font-semibold text-ink">
                                  {line.item}
                                </td>
                                <td className="py-1 pr-2 text-right text-[12px] tabular-nums text-ink">
                                  {line.quantity}
                                </td>
                                <td className="py-1 pr-2 text-right text-[12px] tabular-nums text-ink-muted">
                                  {formatVndAmount(line.price)}
                                </td>
                                <td className="py-1 text-right text-[12px] font-semibold tabular-nums text-ink">
                                  {formatVndAmount(line.amount)}
                                </td>
                              </tr>
                      )}
                          </tbody>
                        </table>

                        <div className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                          <dl className="space-y-1">
                            <Row label="Payment" value={bill.payment} />
                            <Row label="Posted by" value={bill.by} />
                            <Row label="Note" value={bill.note ?? '—'} />
                          </dl>
                          <dl className="space-y-1 rounded-lg bg-slate-50 px-2.5 py-2">
                            <Row label="Subtotal" value={formatVndAmount(bill.subtotal)} />
                            <Row label="Service 5%" value={formatVndAmount(bill.service)} />
                            <Row label="Tax 10%" value={formatVndAmount(bill.tax)} />
                            <div className="flex items-center justify-between border-t border-slate-200 pt-1">
                              <dt className="text-[11.5px] font-bold uppercase tracking-wide text-ink">Total</dt>
                              <dd className="text-[14px] font-bold tabular-nums text-brand">
                                {formatVndAmount(bill.total)}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                }
                  </li>);

          })}
            </ul> :

        room.hkLog.length === 0 ?
        <p className="rounded-lg bg-slate-50 px-3 py-3 text-[12.5px] text-ink-muted">
            No House Keeping charge posted during this stay.
          </p> :

        <div className="overflow-hidden rounded-lg border border-slate-200">
            <div className="scroll-thin max-h-60 overflow-auto">
              <table className="w-full border-collapse text-left">
                <thead className="sticky top-0">
                  <tr>
                    {['Date', 'Time', 'Category', 'Item', 'Qty', 'Amount', 'Bill no', 'By'].map((head, index) =>
                  <th
                    key={head}
                    scope="col"
                    className={`whitespace-nowrap border-b border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted ${
                    index >= 4 && index <= 5 ? 'text-right' : 'text-left'}`
                    }>
                    
                        {head}
                      </th>
                  )}
                  </tr>
                </thead>
                <tbody>
                  {room.hkLog.map((entry) =>
                <tr key={entry.id} className="border-b border-slate-100 last:border-0">
                      <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                        {entry.date}
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                        {entry.time}
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] text-ink-muted">{entry.category}</td>
                      <td className="px-2.5 py-1.5 text-[12px] font-semibold text-ink">
                        {entry.item}
                        {entry.status === 'Void' &&
                    <span className="ml-1.5 rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-rose-600">
                            Void
                          </span>
                    }
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-1.5 text-right text-[12px] tabular-nums text-ink">
                        {entry.quantity}
                      </td>
                      <td
                    className={`whitespace-nowrap px-2.5 py-1.5 text-right text-[12px] tabular-nums ${
                    entry.status === 'Void' ? 'text-ink-faint line-through' : 'text-ink'}`
                    }>
                    
                        {formatVndAmount(entry.amount)}
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                        {entry.billNo}
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] text-ink-muted">{entry.by}</td>
                    </tr>
                )}
                </tbody>
              </table>
            </div>
          </div>
        }
      </div>
    </section>);

}

function Row({ label, value }: {label: string;value: string;}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-[11.5px] text-ink-muted">{label}</dt>
      <dd className="truncate text-[11.5px] font-semibold text-ink">{value}</dd>
    </div>);

}
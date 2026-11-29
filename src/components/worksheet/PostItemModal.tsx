import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, MinusIcon, PlusIcon, XIcon, ChevronLeftIcon } from 'lucide-react';
import {
  billTotals,
  paymentMethods,
  postingCategories,
  SERVICE_RATE,
  TAX_RATE,
  type BillLine,
  type WorksheetRoom } from
'../../data/worksheet';
import { formatVndAmount } from '../../data/hkPosting';

export type PostDraft = {
  category: string;
  lines: BillLine[];
  subtotal: number;
  service: number;
  tax: number;
  total: number;
  billNo: string;
  payment: string;
  note: string;
};

type PostItemModalProps = {
  room: WorksheetRoom;
  categoryCode: string;
  onClose: () => void;
  onPost: (draft: PostDraft) => void;
};

const ease = [0.23, 1, 0.32, 1] as const;

/** Post Item: build the lines for one charge group, review the bill, post it. */
export function PostItemModal({ room, categoryCode, onClose, onPost }: PostItemModalProps) {
  const category = postingCategories.find((entry) => entry.code === categoryCode) ?? postingCategories[0];
  const [query, setQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [surcharge, setSurcharge] = useState('0');
  const [discount, setDiscount] = useState('0');
  const [billNo, setBillNo] = useState('');
  const [payment, setPayment] = useState(paymentMethods[0]);
  const [note, setNote] = useState('');
  const [mobileStep, setMobileStep] = useState<'items' | 'bill'>('items');

  const items = useMemo(() => {
    const term = query.trim().toLowerCase();
    return category.items.filter((item) => !term || item.name.toLowerCase().includes(term));
  }, [category, query]);

  const lines: BillLine[] = useMemo(
    () =>
    category.items.
    filter((item) => (quantities[item.id] ?? 0) > 0).
    map((item) => ({
      item: item.name,
      unit: item.unit,
      quantity: quantities[item.id],
      price: item.price,
      amount: item.price * quantities[item.id]
    })),
    [category, quantities]
  );

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const totals = billTotals(subtotal, Number(surcharge) || 0, Number(discount) || 0);
  const canPost = lines.length > 0;

  const step = (id: string, delta: number) =>
  setQuantities((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease }}
        onClick={onClose}
        className="absolute inset-0 z-50 bg-ink/50" />
      
      <motion.div
        role="dialog"
        aria-label={`Post ${category.label} for room ${room.number}`}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.22, ease }}
        className="absolute inset-x-2 inset-y-3 z-50 mx-auto flex max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl sm:inset-y-6">
        
        <header className="flex shrink-0 items-center gap-2 border-b border-brand-100 bg-brand-50 px-3 py-2 sm:gap-2.5 sm:px-4 sm:py-2.5">
          <h2 className="shrink-0 text-[12.5px] font-bold text-ink sm:text-[15px]">Post Item</h2>
          <span className="h-7 w-px shrink-0 bg-brand-200" aria-hidden="true" />
          <span className="flex shrink-0 items-baseline gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-700">Room</span>
            <span className="text-xl font-bold leading-none tabular-nums text-ink sm:text-2xl">{room.number}</span>
          </span>
          <span className="shrink-0 text-[11px] tabular-nums text-ink-muted">
            Folio <span className="font-bold text-orange-600">{room.folioNo}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close post item"
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
            
            <XIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col md:grid md:grid-cols-10">
          <div
            className={`min-h-0 flex-col md:col-span-6 md:flex ${mobileStep === 'items' ? 'flex' : 'hidden'}`}>
            
            <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-100 px-3 py-2">
              <h3 className="flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wide text-ink">
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-ink-muted">
                  {category.code}
                </span>
                {category.label}
                {category.net &&
                <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                    Net
                  </span>
                }
              </h3>
              <div className="relative min-w-0 flex-1 sm:max-w-[16rem]">
                <SearchIcon
                  className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                  aria-hidden="true" />
                
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search items…"
                  aria-label="Search items"
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-2.5 text-[13px] text-ink placeholder:text-ink-faint transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
                
              </div>
              <span className="text-[12px] tabular-nums text-ink-muted">{items.length} items</span>
            </div>

            <ul className="scroll-thin grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-2 overflow-y-auto p-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => {
                const qty = quantities[item.id] ?? 0;
                const active = qty > 0;
                return (
                  <li
                    key={item.id}
                    className={`flex flex-col justify-between gap-2 rounded-xl border p-2.5 transition-colors ${
                    active ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white'}`
                    }>
                    
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">{item.name}</p>
                      <p className="mt-0.5 text-[11.5px] tabular-nums text-ink-muted">
                        {formatVndAmount(item.price)} / {item.unit}
                      </p>
                    </div>
                    <div
                      className={`flex items-center justify-between rounded-lg border bg-white ${
                      active ? 'border-brand-200' : 'border-slate-200'}`
                      }>
                      
                      <button
                        type="button"
                        onClick={() => step(item.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Decrease ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-l-lg text-ink-muted transition-colors hover:bg-slate-50 hover:text-brand disabled:cursor-not-allowed disabled:opacity-30">
                        
                        <MinusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        value={qty}
                        onChange={(event) =>
                        setQuantities((prev) => ({
                          ...prev,
                          [item.id]: Math.max(0, Number(event.target.value) || 0)
                        }))
                        }
                        aria-label={`Quantity for ${item.name}`}
                        className={`h-7 min-w-0 flex-1 border-x border-slate-200 bg-transparent text-center text-[12.5px] font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-100 ${
                        active ? 'text-brand' : 'text-ink-muted'}`
                        } />
                      
                      <button
                        type="button"
                        onClick={() => step(item.id, 1)}
                        aria-label={`Increase ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-r-lg text-ink-muted transition-colors hover:bg-slate-50 hover:text-brand">
                        
                        <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>);

              })}
            </ul>

            <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-slate-200 bg-white px-3 py-2 md:hidden">
              <span className="mr-auto text-[12px] tabular-nums text-ink-muted">{lines.length} selected</span>
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] font-semibold text-ink-muted transition-colors hover:text-ink">
                
                Cancel
              </button>
              <button
                type="button"
                disabled={!canPost}
                onClick={() => setMobileStep('bill')}
                className="h-9 rounded-lg bg-brand px-5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40">
                
                Next
              </button>
            </footer>
          </div>

          <aside
            aria-label="Bill summary"
            className={`min-h-0 flex-col border-t border-slate-200 bg-slate-50 md:col-span-4 md:flex md:border-l md:border-t-0 ${
            mobileStep === 'bill' ? 'flex' : 'hidden'}`
            }>
            
            <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 px-3 py-2 md:hidden">
              <button
                type="button"
                onClick={() => setMobileStep('items')}
                className="flex h-8 items-center gap-1 rounded-lg px-1.5 text-[12.5px] font-semibold text-ink-muted transition-colors hover:text-brand">
                
                <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
                Items
              </button>
              <span className="text-[12.5px] font-bold text-ink">Bill</span>
            </div>
            <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-3">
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
                  {lines.length === 0 ?
                  <tr>
                      <td colSpan={4} className="py-4 text-center text-[12px] text-ink-muted">
                        No item selected yet — pick items on the left to add them to this bill.
                      </td>
                    </tr> :

                  lines.map((line) =>
                  <tr key={line.item} className="border-b border-slate-200/70 last:border-0">
                        <td className="max-w-[9rem] truncate py-1 pr-2 text-[12px] font-semibold text-ink">
                          {line.item}
                        </td>
                        <td className="py-1 pr-2 text-right text-[12px] tabular-nums text-ink">{line.quantity}</td>
                        <td className="py-1 pr-2 text-right text-[12px] tabular-nums text-ink-muted">
                          {formatVndAmount(line.price)}
                        </td>
                        <td className="py-1 text-right text-[12px] font-semibold tabular-nums text-ink">
                          {formatVndAmount(line.amount)}
                        </td>
                      </tr>
                  )
                  }
                </tbody>
              </table>

              <div className="mt-2.5 space-y-1">
                <PercentField id="sur" label="Sur %" value={surcharge} amount={totals.surcharge} onChange={setSurcharge} />
                <PercentField id="disc" label="Disc %" value={discount} amount={totals.discount} onChange={setDiscount} />
              </div>

              <dl className="mt-2.5 space-y-1 border-t border-slate-200 pt-2">
                <Row label="Subtotal" value={formatVndAmount(subtotal)} />
                <Row label={`Service ${SERVICE_RATE * 100}%`} value={formatVndAmount(totals.service)} />
                <Row label={`Tax ${TAX_RATE * 100}%`} value={formatVndAmount(totals.tax)} />
                <div className="flex items-center justify-between border-t border-slate-200 pt-1.5">
                  <dt className="text-[12.5px] font-bold uppercase tracking-wide text-ink">Total</dt>
                  <dd className="text-[16px] font-bold tabular-nums text-brand">{formatVndAmount(totals.total)}</dd>
                </div>
              </dl>

              <div className="mt-3 grid gap-2">
                <Field id="bill-no" label="Bill no">
                  <input
                    id="bill-no"
                    type="text"
                    value={billNo}
                    onChange={(event) => setBillNo(event.target.value)}
                    placeholder="Auto"
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
                  
                </Field>
                <Field id="payment" label="Payment">
                  <select
                    id="payment"
                    value={payment}
                    onChange={(event) => setPayment(event.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100">
                    
                    {paymentMethods.map((method) =>
                    <option key={method}>{method}</option>
                    )}
                  </select>
                </Field>
                <Field id="note-bill" label="Note bill">
                  <textarea
                    id="note-bill"
                    rows={2}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Add notes…"
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
                  
                </Field>
              </div>
            </div>

            <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-slate-200 bg-white px-3 py-2.5">
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] font-semibold text-ink-muted transition-colors hover:text-ink">
                
                Cancel
              </button>
              <button
                type="button"
                disabled={!canPost}
                onClick={() =>
                onPost({
                  category: category.label,
                  lines,
                  subtotal,
                  service: totals.service,
                  tax: totals.tax,
                  total: totals.total,
                  billNo: billNo || `HK-${room.number}-${String(room.bills.length + 1).padStart(2, '0')}`,
                  payment,
                  note
                })
                }
                className="h-9 rounded-lg bg-brand px-5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40">
                
                Next
              </button>
            </footer>
          </aside>
        </div>
      </motion.div>
    </>);

}

function Field({ id, label, children }: {id: string;label: string;children: React.ReactNode;}) {
  return (
    <div>
      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-ink-muted" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>);

}

function PercentField({
  id,
  label,
  value,
  amount,
  onChange






}: {id: string;label: string;value: string;amount: number;onChange: (value: string) => void;}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
        {label}
      </label>
      <span className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          min={0}
          max={100}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-7 w-20 rounded-md border border-slate-200 bg-white px-2 text-center text-[12px] tabular-nums text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
        
        <span className="w-20 text-right text-[11.5px] tabular-nums text-ink-muted">{formatVndAmount(amount)}</span>
      </span>
    </div>);

}

function Row({ label, value }: {label: string;value: string;}) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-[12.5px] text-ink-muted">{label}</dt>
      <dd className="text-[12.5px] font-semibold tabular-nums text-ink">{value}</dd>
    </div>);

}
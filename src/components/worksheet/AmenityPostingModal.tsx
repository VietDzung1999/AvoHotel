import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  XIcon,
  MinusIcon,
  PlusIcon,
  ClipboardCheckIcon,
  BriefcaseIcon,
  RotateCcwIcon,
  TagIcon,
  TriangleAlertIcon,
  Trash2Icon,
  CheckIcon } from
'lucide-react';
import {
  amenityExtraGroups,
  amenityExtraReasons,
  amenityReturnReasons,
  type AmenityExtraCatalogItem,
  type WorksheetRoom } from
'../../data/worksheet';

export type AmenityExtraDraft = {
  key: string;
  name: string;
  unit: string;
  quantity: number;
  reason: string;
  returnable: boolean;
};

export type AmenityReturnDraft = {id: string;name: string;unit: string;quantity: number;reason: string;};

export type AmenityPostingDraft = {
  setup: Record<string, number>;
  extras: AmenityExtraDraft[];
  returns: AmenityReturnDraft[];
};

type AmenityPostingModalProps = {
  room: WorksheetRoom;
  onClose: () => void;
  onSave: (draft: AmenityPostingDraft) => void;
};

type Tab = 'setup' | 'extra' | 'return';

const ease = [0.23, 1, 0.32, 1] as const;

const tabs: {
  key: Tab;
  label: string;
  caption: string;
  Icon: typeof ClipboardCheckIcon;
  tone: string;
  activeBorder: string;
}[] = [
{
  key: 'setup',
  label: 'Setup',
  caption: 'Apply standard',
  Icon: ClipboardCheckIcon,
  tone: 'text-brand',
  activeBorder: 'border-brand bg-brand-50'
},
{
  key: 'extra',
  label: 'Extra',
  caption: 'Add extra items',
  Icon: BriefcaseIcon,
  tone: 'text-amber-600',
  activeBorder: 'border-amber-300 bg-amber-50'
},
{
  key: 'return',
  label: 'Return',
  caption: 'Collect returnables',
  Icon: RotateCcwIcon,
  tone: 'text-emerald-600',
  activeBorder: 'border-emerald-300 bg-emerald-50'
}];


const field =
'h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100';

/** Amenity posting: stage setup, extras and returns, then save them to the room. */
export function AmenityPostingModal({ room, onClose, onSave }: AmenityPostingModalProps) {
  const [tab, setTab] = useState<Tab>('setup');
  const [setup, setSetup] = useState<Record<string, number>>(() =>
  Object.fromEntries(room.amenitySetup.map((line) => [line.code, line.posted]))
  );
  const [extras, setExtras] = useState<AmenityExtraDraft[]>([]);
  const [returns, setReturns] = useState<AmenityReturnDraft[]>([]);

  const [group, setGroup] = useState(amenityExtraGroups[0].name);
  const [extraItem, setExtraItem] = useState<AmenityExtraCatalogItem | null>(null);
  const [extraQty, setExtraQty] = useState(1);
  const [extraReason, setExtraReason] = useState(amenityExtraReasons[0]);

  const [returnPicks, setReturnPicks] = useState<Record<string, number>>({});
  const [returnReason, setReturnReason] = useState(amenityReturnReasons[0]);

  const setupChanged = room.amenitySetup.some((line) => (setup[line.code] ?? 0) !== line.posted);
  const dirty = setupChanged || extras.length > 0 || returns.length > 0;

  const groupItems = amenityExtraGroups.find((entry) => entry.name === group)?.items ?? [];
  const pendingReturns = useMemo(
    () => room.amenityReturns.filter((line) => !returns.some((entry) => entry.id === line.id)),
    [room.amenityReturns, returns]
  );
  const pickedCount = Object.keys(returnPicks).length;

  const stepSetup = (code: string, delta: number) =>
  setSetup((prev) => ({ ...prev, [code]: Math.max(0, (prev[code] ?? 0) + delta) }));

  const groups = useMemo(() => {
    const list: {name: string;lines: typeof room.amenitySetup;}[] = [];
    room.amenitySetup.forEach((line) => {
      const entry = list.find((item) => item.name === line.group);
      if (entry) entry.lines.push(line);else
      list.push({ name: line.group, lines: [line] });
    });
    return list;
  }, [room.amenitySetup]);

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
        aria-label={`Amenity posting for room ${room.number}`}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.22, ease }}
        className="absolute inset-x-2 inset-y-3 z-50 mx-auto flex max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl sm:inset-y-6">
        
        <header className="flex shrink-0 items-center gap-2 border-b border-brand-100 bg-brand-50 px-3 py-2 sm:gap-2.5">
          <h2 className="shrink-0 text-[12.5px] font-bold text-ink sm:text-[15px]">Amenity Posting</h2>
          <span className="h-7 w-px shrink-0 bg-brand-200" aria-hidden="true" />
          <span className="flex shrink-0 items-baseline gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-700">Room</span>
            <span className="text-xl font-bold leading-none tabular-nums text-ink sm:text-2xl">{room.number}</span>
          </span>
          <span className="shrink-0 text-[11px] text-ink-muted">{room.roomType}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close amenity posting"
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
            
            <XIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div role="tablist" aria-label="Amenity posting" className="grid shrink-0 grid-cols-3 gap-2 px-2.5 py-2">
          {tabs.map((entry) => {
            const active = tab === entry.key;
            const badge =
            entry.key === 'extra' ? extras.length : entry.key === 'return' ? pendingReturns.length : undefined;
            return (
              <button
                key={entry.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(entry.key)}
                aria-label={entry.label}
                title={entry.label}
                className={`flex items-center justify-center gap-2 rounded-lg border px-2.5 py-1.5 transition-colors sm:justify-start sm:text-left ${
                active ? entry.activeBorder : 'border-slate-200 bg-white hover:border-slate-300'}`
                }>
                
                <entry.Icon className={`h-4.5 w-4.5 shrink-0 ${entry.tone}`} aria-hidden="true" />
                <span className="hidden min-w-0 sm:block">
                  <span className={`block text-[13px] font-bold ${entry.tone}`}>{entry.label}</span>
                  <span className="block truncate text-[10.5px] text-ink-muted">{entry.caption}</span>
                </span>
                {badge ?
                <span
                  className={`flex h-5 min-w-[1.25rem] shrink-0 items-center justify-center rounded-full px-1 text-[11px] font-bold text-white sm:ml-auto ${
                  entry.key === 'extra' ? 'bg-amber-500' : 'bg-emerald-600'}`
                  }>
                  
                    {badge}
                  </span> :
                null}
              </button>);

          })}
        </div>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-2.5 pb-2.5">
          {tab === 'setup' &&
          <section aria-label="Amenity setup" className="overflow-hidden rounded-lg border border-slate-200">
              <header className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
                <div className="min-w-0">
                  <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-brand">
                    Amenities list <span className="text-ink-muted">({room.amenitySetup.length} items)</span>
                  </h3>
                  <p className="text-[10.5px] text-ink-muted">Apply the standard setup, then adjust any variance.</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <button
                  type="button"
                  onClick={() =>
                  setSetup(Object.fromEntries(room.amenitySetup.map((line) => [line.code, line.setup])))
                  }
                  className="h-8 rounded-lg bg-brand px-3 text-[12px] font-semibold text-white transition-colors hover:bg-brand-600">
                  
                    Apply amenities
                  </button>
                  <button
                  type="button"
                  onClick={() => setSetup(Object.fromEntries(room.amenitySetup.map((line) => [line.code, 0])))}
                  className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-semibold text-ink-muted transition-colors hover:text-ink">
                  
                    Clear
                  </button>
                </div>
              </header>

              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    {['Amenity', 'Unit', 'Setup', 'Post'].map((head, index) =>
                  <th
                    key={head}
                    scope="col"
                    className={`whitespace-nowrap border-b border-slate-200 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-ink-muted ${
                    index >= 2 ? 'text-right' : 'text-left'}`
                    }>
                    
                        {head}
                      </th>
                  )}
                  </tr>
                </thead>
                <tbody>
                  {groups.map((entry) =>
                <React.Fragment key={entry.name}>
                      <tr>
                        <td colSpan={4} className="bg-brand-50/70 px-3 py-1.5">
                          <span className="flex items-center gap-1.5 text-[11.5px] font-bold text-brand-700">
                            <TagIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            {entry.name}
                            <span className="font-medium text-ink-muted">({entry.lines.length} items)</span>
                          </span>
                        </td>
                      </tr>
                      {entry.lines.map((line) =>
                  <tr key={line.code} className="border-b border-slate-100 last:border-0">
                          <td className="px-3 py-1.5 text-[12.5px] text-ink">{line.name}</td>
                          <td className="px-3 py-1.5 text-[12px] text-ink-muted">{line.unit}</td>
                          <td className="px-3 py-1.5 text-right text-[12.5px] font-bold tabular-nums text-brand">
                            {line.setup}
                          </td>
                          <td className="px-3 py-1">
                            <span className="ml-auto flex w-[6.5rem] items-center justify-between rounded-lg border border-slate-200 bg-white">
                              <button
                          type="button"
                          onClick={() => stepSetup(line.code, -1)}
                          disabled={(setup[line.code] ?? 0) === 0}
                          aria-label={`Decrease ${line.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-l-lg text-ink-muted transition-colors hover:bg-slate-50 hover:text-brand disabled:cursor-not-allowed disabled:opacity-30">
                          
                                <MinusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="flex-1 border-x border-slate-200 text-center text-[12.5px] font-semibold tabular-nums text-ink">
                                {setup[line.code] ?? 0}
                              </span>
                              <button
                          type="button"
                          onClick={() => stepSetup(line.code, 1)}
                          aria-label={`Increase ${line.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-r-lg text-ink-muted transition-colors hover:bg-slate-50 hover:text-brand">
                          
                                <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </span>
                          </td>
                        </tr>
                  )}
                    </React.Fragment>
                )}
                </tbody>
              </table>
            </section>
          }

          {tab === 'extra' &&
          <section aria-label="Extra items" className="space-y-2">
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <header className="border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
                  <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-amber-700">Add extra item</h3>
                  <p className="text-[10.5px] text-ink-muted">Pick a category, choose an item, set quantity and reason.</p>
                </header>

                <div className="px-2.5 py-2">
                  <div className="flex flex-wrap items-end gap-2">
                    <div className="min-w-0 flex-1 sm:max-w-[16rem]">
                      <label
                      className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-ink-muted"
                      htmlFor="extra-group">
                      
                        Category
                      </label>
                      <select
                      id="extra-group"
                      value={group}
                      onChange={(event) => {
                        setGroup(event.target.value);
                        setExtraItem(null);
                      }}
                      className={`${field} w-full`}>
                      
                        {amenityExtraGroups.map((entry) =>
                      <option key={entry.name} value={entry.name}>
                            {entry.name} ({entry.items.length})
                          </option>
                      )}
                      </select>
                    </div>
                  </div>

                  <ul className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {groupItems.map((item) => {
                    const out = item.stock === 0;
                    const active = extraItem?.name === item.name;
                    const qty = active ? extraQty : 0;
                    return (
                      <li
                        key={item.name}
                        className={`flex flex-col gap-1.5 rounded-lg border p-2 transition-colors ${
                        out ?
                        'border-slate-200 bg-slate-50 opacity-70' :
                        active ?
                        'border-amber-300 bg-amber-50' :
                        'border-slate-200 bg-white'}`
                        }>
                        
                          <div className="min-w-0">
                            <p className="truncate text-[12.5px] font-semibold text-ink">{item.name}</p>
                            <p className="flex items-center gap-1.5 text-[11px]">
                              {out ?
                            <span className="flex items-center gap-1 font-semibold text-rose-600">
                                  <TriangleAlertIcon className="h-3 w-3" aria-hidden="true" />
                                  Out of stock
                                </span> :

                            <span className="tabular-nums text-ink-muted">stock {item.stock}</span>
                            }
                              {item.returnable &&
                            <span className="ml-auto rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                                  Returnable
                                </span>
                            }
                            </p>
                          </div>
                          <div
                          className={`flex items-center justify-between rounded-lg border bg-white ${
                          active ? 'border-amber-300' : 'border-slate-200'}`
                          }>
                          
                            <button
                            type="button"
                            disabled={out || qty === 0}
                            onClick={() => {
                              const next = Math.max(0, qty - 1);
                              if (next === 0) setExtraItem(null);else
                              {
                                setExtraItem(item);
                                setExtraQty(next);
                              }
                            }}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-l-lg text-ink-muted transition-colors hover:bg-slate-50 hover:text-amber-600 disabled:cursor-not-allowed disabled:opacity-30">
                            
                              <MinusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span
                            className={`h-7 flex-1 border-x border-slate-200 text-center text-[12.5px] font-semibold leading-7 tabular-nums ${
                            active ? 'text-amber-700' : 'text-ink-muted'}`
                            }>
                            
                              {qty}
                            </span>
                            <button
                            type="button"
                            disabled={out || qty >= item.stock}
                            onClick={() => {
                              setExtraItem(item);
                              setExtraQty(active ? Math.min(item.stock, qty + 1) : 1);
                            }}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-r-lg text-ink-muted transition-colors hover:bg-slate-50 hover:text-amber-600 disabled:cursor-not-allowed disabled:opacity-30">
                            
                              <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </li>);

                  })}
                  </ul>

                  <div className="mt-2 flex flex-wrap items-end gap-2">
                    <div className="min-w-0 flex-1">
                      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-ink-muted" htmlFor="extra-reason">
                        Reason
                      </label>
                      <select
                      id="extra-reason"
                      value={extraReason}
                      onChange={(event) => setExtraReason(event.target.value)}
                      disabled={!extraItem}
                      className={`${field} w-full disabled:opacity-50`}>
                      
                        {amenityExtraReasons.map((reason) =>
                      <option key={reason}>{reason}</option>
                      )}
                      </select>
                    </div>
                    <button
                    type="button"
                    disabled={!extraItem || extraQty < 1 || extraQty > (extraItem?.stock ?? 0)}
                    onClick={() => {
                      if (!extraItem) return;
                      setExtras((prev) => [
                      ...prev,
                      {
                        key: `${extraItem.name}-${Date.now()}`,
                        name: extraItem.name,
                        unit: extraItem.unit,
                        quantity: extraQty,
                        reason: extraReason,
                        returnable: extraItem.returnable
                      }]
                      );
                      setExtraItem(null);
                      setExtraQty(1);
                    }}
                    aria-label="Add extra item"
                    className="flex h-9 w-9 items-center justify-center gap-1.5 rounded-lg bg-amber-600 text-[13px] font-semibold text-white transition-colors hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:px-3.5">
                    
                      <PlusIcon className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>
                  {extraItem && extraQty > extraItem.stock &&
                <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-semibold text-rose-600">
                      <TriangleAlertIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      Only {extraItem.stock} {extraItem.unit} left in the pantry.
                    </p>
                }
                </div>
              </div>

              <StagedList
              title={`Extras to post (${extras.length})`}
              empty="Nothing staged yet."
              rows={extras.map((entry) => ({
                id: entry.key,
                primary: entry.name,
                secondary: entry.reason,
                quantity: `+${entry.quantity} ${entry.unit}`,
                tone: 'text-amber-700'
              }))}
              onRemove={(id) => setExtras((prev) => prev.filter((entry) => entry.key !== id))} />
            

              <BorrowedList room={room} />
            </section>
          }

          {tab === 'return' &&
          <section aria-label="Return items" className="space-y-2">
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <header className="border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
                  <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-emerald-700">
                    Collect returnable
                  </h3>
                  <p className="text-[10.5px] text-ink-muted">
                    Items the guest borrowed on top of the standard setup.
                  </p>
                </header>

                <div className="px-2.5 py-2">
                  {pendingReturns.length === 0 ?
                <p className="text-[12.5px] text-ink-muted">Nothing left to collect from this room.</p> :

                <>
                      <ul className="grid gap-1.5 sm:grid-cols-2">
                        {pendingReturns.map((line) => {
                      const picked = returnPicks[line.id];
                      const active = picked !== undefined;
                      return (
                        <li
                          key={line.id}
                          className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-colors ${
                          active ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-white'}`
                          }>
                          
                              <input
                            type="checkbox"
                            id={`return-${line.id}`}
                            checked={active}
                            onChange={(event) =>
                            setReturnPicks((prev) => {
                              const next = { ...prev };
                              if (event.target.checked) next[line.id] = line.quantity;else
                              delete next[line.id];
                              return next;
                            })
                            }
                            className="h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600 focus:ring-emerald-200" />
                          
                              <label htmlFor={`return-${line.id}`} className="min-w-0 flex-1 cursor-pointer">
                                <span className="block truncate text-[12.5px] font-semibold text-ink">{line.name}</span>
                                <span className="block text-[11px] text-ink-muted">
                                  Due {line.dueBy} · borrowed {line.quantity} {line.unit}
                                </span>
                              </label>
                              <input
                            type="number"
                            min={1}
                            max={line.quantity}
                            value={picked ?? line.quantity}
                            disabled={!active}
                            onChange={(event) =>
                            setReturnPicks((prev) => ({
                              ...prev,
                              [line.id]: Math.min(
                                line.quantity,
                                Math.max(1, Number(event.target.value) || 1)
                              )
                            }))
                            }
                            aria-label={`Return quantity for ${line.name}`}
                            className="h-8 w-16 shrink-0 rounded-lg border border-slate-200 bg-white px-1.5 text-center text-[12.5px] tabular-nums text-ink disabled:opacity-40" />
                          
                            </li>);

                    })}
                      </ul>

                      <div className="mt-2.5 flex items-end gap-2">
                        <div className="min-w-0 flex-1">
                          <label
                        className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-ink-muted"
                        htmlFor="return-reason">
                        
                            Reason
                          </label>
                          <select
                        id="return-reason"
                        value={returnReason}
                        onChange={(event) => setReturnReason(event.target.value)}
                        className={`${field} w-full`}>
                        
                            {amenityReturnReasons.map((reason) =>
                        <option key={reason}>{reason}</option>
                        )}
                          </select>
                        </div>
                        <button
                      type="button"
                      disabled={pickedCount === 0}
                      onClick={() => {
                        const picked = pendingReturns.
                        filter((line) => returnPicks[line.id] !== undefined).
                        map((line) => ({
                          id: line.id,
                          name: line.name,
                          unit: line.unit,
                          quantity: returnPicks[line.id],
                          reason: returnReason
                        }));
                        if (picked.length === 0) return;
                        setReturns((prev) => [...prev, ...picked]);
                        setReturnPicks({});
                      }}
                      aria-label="Confirm return"
                      title="Confirm return"
                      className="flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:px-3.5">
                      
                          <CheckIcon className="h-4 w-4" aria-hidden="true" />
                          <span className="hidden sm:inline">
                            Confirm return{pickedCount > 0 ? ` (${pickedCount})` : ''}
                          </span>
                        </button>
                      </div>
                    </>
                }
                </div>
              </div>

              <StagedList
              title={`Returned in this posting (${returns.length})`}
              empty="No item returned yet."
              rows={returns.map((entry) => ({
                id: entry.id,
                primary: entry.name,
                secondary: entry.reason,
                quantity: `−${entry.quantity} ${entry.unit}`,
                tone: 'text-emerald-700'
              }))}
              onRemove={(id) => setReturns((prev) => prev.filter((entry) => entry.id !== id))} />
            

              <BorrowedList room={room} />
            </section>
          }
        </div>

        <footer className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white px-2.5 py-2">
          {dirty &&
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-amber-700">
              <TriangleAlertIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Changes are not saved yet
            </p>
          }
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] font-semibold text-ink-muted transition-colors hover:text-ink">
              
              Cancel
            </button>
            <button
              type="button"
              disabled={!dirty}
              onClick={() => onSave({ setup, extras, returns })}
              className="h-9 rounded-lg bg-brand px-5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40">
              
              Save
            </button>
          </div>
        </footer>
      </motion.div>
    </>);

}

function StagedList({
  title,
  empty,
  rows,
  onRemove





}: {title: string;empty: string;rows: {id: string;primary: string;secondary: string;quantity: string;tone: string;}[];onRemove: (id: string) => void;}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <header className="border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-slate-600">{title}</h3>
      </header>
      {rows.length === 0 ?
      <p className="px-2.5 py-2 text-[12.5px] text-ink-muted">{empty}</p> :

      <ul>
          {rows.map((row) =>
        <li key={row.id} className="flex items-center gap-3 border-b border-slate-100 px-2.5 py-1.5 last:border-0">
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-[12.5px] font-semibold ${row.tone}`}>{row.primary}</span>
                <span className="block text-[11px] text-ink-muted">{row.secondary}</span>
              </span>
              <span className={`shrink-0 text-[12.5px] font-bold tabular-nums ${row.tone}`}>{row.quantity}</span>
              <button
            type="button"
            onClick={() => onRemove(row.id)}
            aria-label={`Remove ${row.primary}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-faint transition-colors hover:bg-rose-50 hover:text-rose-600">
            
                <Trash2Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
        )}
        </ul>
      }
    </div>);

}

function BorrowedList({ room }: {room: WorksheetRoom;}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <header className="border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-slate-600">
          Currently borrowed ({room.amenityExtras.length})
        </h3>
      </header>
      {room.amenityExtras.length === 0 ?
      <p className="px-2.5 py-2 text-[12.5px] text-ink-muted">No extra item lent to this room.</p> :

      <ul>
          {room.amenityExtras.map((line) =>
        <li key={line.id} className="flex items-center gap-3 border-b border-slate-100 px-2.5 py-1.5 last:border-0">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-semibold text-ink">{line.name}</span>
                <span className="block text-[11px] text-ink-muted">
                  {line.borrowedAt} · {line.staff}
                  {line.note ? ` · ${line.note}` : ''}
                </span>
              </span>
              <span className="shrink-0 text-[12.5px] font-bold tabular-nums text-amber-700">
                +{line.quantity} {line.unit}
              </span>
              {line.returnable &&
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-50 text-amber-700 sm:h-auto sm:w-auto sm:px-1.5 sm:py-0.5"
            title="Returnable">
            
                  <RotateCcwIcon className="h-3.5 w-3.5 sm:hidden" aria-label="Returnable" />
                  <span className="hidden text-[10.5px] font-semibold sm:inline">Returnable</span>
                </span>
          }
            </li>
        )}
        </ul>
      }
    </div>);

}
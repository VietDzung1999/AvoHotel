import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangleIcon, PlusIcon, SearchIcon } from 'lucide-react';
import { DatePicker } from '../DatePicker';
import { DialogShell } from './DialogShell';
import {
  CodeBadge,
  Field,
  Segmented,
  SelectInput,
  Stepper,
  TextInput,
  primaryButton,
  secondaryButton } from
'./formPrimitives';
import { rateCodes, roomTypes } from '../../data/newReservation';
import type { RoomDraft, RoomType } from '../../types/newReservation';
import { addNights, formatVnd, nightsBetween, pluralize, rateFor } from '../../utils/booking';

type RoomPick = {qty: number;adults: number;children: number;rateCode: string;manualRate: string;};
type Tab = 'all' | 'available' | 'overbooked' | 'selected';
type RateMode = 'code' | 'manual';

type SelectRoomTypesModalProps = {
  arrival: string;
  nights: number;
  availableTypes?: RoomType[];
  onClose: () => void;
  onAdd: (drafts: RoomDraft[], arrival: string, nights: number) => void;
};

const columns = 'sm:grid-cols-[64px_minmax(0,1fr)_128px_128px_112px]';

export function SelectRoomTypesModal({
  arrival: initialArrival,
  nights: initialNights,
  availableTypes,
  onClose,
  onAdd
}: SelectRoomTypesModalProps) {
  const catalogTypes = availableTypes ?? roomTypes;
  const [arrival, setArrival] = useState(initialArrival);
  const [nights, setNights] = useState(initialNights);
  const [rateMode, setRateMode] = useState<RateMode>('code');
  const [defaultRate, setDefaultRate] = useState('BAR');
  const [defaultManual, setDefaultManual] = useState('');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<Tab>('all');
  const [picks, setPicks] = useState<Record<string, RoomPick>>({});
  const departure = addNights(arrival, nights);

  const counts: Record<Tab, number> = {
    all: catalogTypes.length,
    available: catalogTypes.filter((type) => type.available > 0).length,
    overbooked: catalogTypes.filter((type) => type.available < 0).length,
    selected: Object.keys(picks).length
  };

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return catalogTypes.filter((type) => {
      const matchesTab =
      tab === 'all' ||
      tab === 'available' && type.available > 0 ||
      tab === 'overbooked' && type.available < 0 ||
      tab === 'selected' && Boolean(picks[type.code]);
      const matchesTerm = !term || type.code.toLowerCase().includes(term) || type.name.toLowerCase().includes(term);
      return matchesTab && matchesTerm;
    });
  }, [catalogTypes, search, tab, picks]);

  const unitRate = (type: RoomType, pick: RoomPick) =>
  rateMode === 'manual' ? Number(pick.manualRate) || 0 : rateFor(type.code, pick.rateCode);

  const setPick = (code: string, patch: Partial<RoomPick>) =>
  setPicks((previous) => ({ ...previous, [code]: { ...previous[code], ...patch } }));

  const setQty = (type: RoomType, qty: number) =>
  setPicks((previous) => {
    if (qty <= 0) {
      const { [type.code]: _removed, ...rest } = previous;
      return rest;
    }
    const existing = previous[type.code] ?? {
      qty: 0,
      adults: 1,
      children: 0,
      rateCode: defaultRate,
      manualRate: defaultManual || String(rateFor(type.code, defaultRate))
    };
    return { ...previous, [type.code]: { ...existing, qty } };
  });

  const applyToAll = (patch: Partial<RoomPick>) =>
  setPicks((previous) =>
  Object.fromEntries(Object.entries(previous).map(([code, pick]) => [code, { ...pick, ...patch }]))
  );

  const selection = Object.entries(picks).
  map(([code, pick]) => ({ type: catalogTypes.find((item) => item.code === code), pick })).
  filter((entry): entry is {type: RoomType;pick: RoomPick;} => Boolean(entry.type));
  const roomCount = selection.reduce((sum, { pick }) => sum + pick.qty, 0);
  const guestCount = selection.reduce((sum, { pick }) => sum + pick.qty * (pick.adults + pick.children), 0);
  const total = selection.reduce((sum, { type, pick }) => sum + pick.qty * unitRate(type, pick) * nights, 0);

  const handleAdd = () => {
    const drafts = selection.flatMap(({ type, pick }) =>
    Array.from({ length: pick.qty }, () => ({
      typeCode: type.code,
      adults: pick.adults,
      children: pick.children,
      rateCode: pick.rateCode,
      rate: unitRate(type, pick),
      override: rateMode === 'manual'
    }))
    );
    onAdd(drafts, arrival, nights);
  };

  return (
    <DialogShell
      title="Select room types"
      subtitle="Choose quantities, then fine-tune occupancy and rate per type."
      width="max-w-5xl"
      tall
      bodyClassName="flex flex-col overflow-hidden"
      onClose={onClose}
      footer={
      <>
          <p className="text-[13px] text-ink-muted">
            <span className="font-medium text-ink">{pluralize(roomCount, 'room')}</span> · {pluralize(guestCount, 'guest')} ·{' '}
            {pluralize(nights, 'night')}
            <span className="mx-2 text-slate-300">—</span>
            Total <span className="font-semibold tabular-nums text-ink">{formatVnd(total)}</span>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className={secondaryButton}>
              Cancel
            </button>
            <button type="button" onClick={handleAdd} disabled={roomCount === 0} className={primaryButton}>
              {roomCount > 1 ? `Add ${roomCount} Rooms` : 'Add Rooms'}
            </button>
          </div>
        </>
      }>
      
      <div className="flex shrink-0 flex-wrap items-end gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3">
        <Field label="Arrival" className="w-36">
          <DatePicker dense value={arrival} onChange={setArrival} ariaLabel="Arrival date" />
        </Field>
        <Field label="Nights">
          <Stepper value={nights} onChange={setNights} min={1} max={60} label="Nights" />
        </Field>
        <Field label="Departure" className="w-36">
          <DatePicker
            dense
            value={departure}
            onChange={(value) => setNights(nightsBetween(arrival, value))}
            ariaLabel="Departure date" />
          
        </Field>
        <div className="hidden h-9 w-px bg-slate-200 md:block" aria-hidden="true" />
        <Field label="Default rate">
          <div className="flex gap-2">
            <Segmented<RateMode>
              ariaLabel="Default rate mode"
              value={rateMode}
              onChange={setRateMode}
              options={[
              { value: 'code', label: 'Code' },
              { value: 'manual', label: 'Manual' }]
              } />
            
            {rateMode === 'code' ?
            <SelectInput
              aria-label="Default rate code"
              value={defaultRate}
              onChange={(event) => {
                setDefaultRate(event.target.value);
                applyToAll({ rateCode: event.target.value });
              }}
              className="w-28">
              
                {rateCodes.map((rate) =>
              <option key={rate.code} value={rate.code}>
                    {rate.code}
                  </option>
              )}
              </SelectInput> :

            <TextInput
              aria-label="Default manual rate"
              inputMode="numeric"
              placeholder="Rate / night"
              value={defaultManual}
              onChange={(event) => {
                const value = event.target.value.replace(/\D/g, '');
                setDefaultManual(value);
                if (value) applyToAll({ manualRate: value });
              }}
              className="w-32 tabular-nums" />

            }
          </div>
        </Field>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-200 px-5 py-2.5">
        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search room types</span>
          <SearchIcon
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
            aria-hidden="true" />
          
          <TextInput
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search code or name"
            className="pl-8" />
          
        </label>
        <div className="scroll-none overflow-x-auto">
          <Segmented<Tab>
            ariaLabel="Filter room types"
            value={tab}
            onChange={setTab}
            options={(['all', 'available', 'overbooked', 'selected'] as Tab[]).map((key) => ({
              value: key,
              label:
              <>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                  <span className="tabular-nums text-ink-faint">{counts[key]}</span>
                </>

            }))} />
          
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto">
        <div
          className={`sticky top-0 z-10 hidden border-b border-slate-200 bg-white px-5 py-2 text-[11px] font-medium text-ink-muted sm:grid ${columns} sm:gap-3`}>
          
          <span>Code</span>
          <span>Room type</span>
          <span>Availability</span>
          <span className="text-right">Rate / night</span>
          <span className="text-right">Quantity</span>
        </div>

        {visible.length === 0 ?
        <p className="px-5 py-10 text-center text-[13px] text-ink-muted">No room types match this filter.</p> :

        <ul>
            {visible.map((type) => {
            const pick = picks[type.code];
            const rate = pick ? unitRate(type, pick) : rateFor(type.code, defaultRate);
            const overbookBy = pick ? Math.max(0, pick.qty - Math.max(0, type.available)) : 0;
            return (
              <li key={type.code} className={`border-b border-slate-100 ${pick ? 'bg-brand-50/40' : ''}`}>
                  <div className={`flex items-center gap-3 px-5 py-2.5 sm:grid ${columns}`}>
                    <CodeBadge code={type.code} className="hidden w-fit sm:inline-flex" />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 truncate text-[13px] font-medium text-ink">
                        <CodeBadge code={type.code} className="sm:hidden" />
                        {type.name}
                      </p>
                      <p className="truncate text-[11px] text-ink-muted">
                        {type.bed}
                        <span className="sm:hidden"> · {formatVnd(rate)}</span>
                      </p>
                    </div>
                    <div className="hidden sm:block">
                      <AvailabilityBadge available={type.available} />
                    </div>
                    <span className="hidden text-right text-[13px] font-medium tabular-nums text-ink sm:block">
                      {formatVnd(rate)}
                    </span>
                    <div className="flex shrink-0 justify-end">
                      {pick ?
                    <Stepper
                      dense
                      value={pick.qty}
                      min={0}
                      max={20}
                      onChange={(value) => setQty(type, value)}
                      label={`${type.name} quantity`} /> :


                    <button
                      type="button"
                      onClick={() => setQty(type, 1)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-medium text-ink transition-colors duration-150 ease-out hover:border-brand-300 hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
                      
                          <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          Add
                        </button>
                    }
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {pick &&
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden">
                    
                        <div className="flex flex-wrap items-end gap-3 px-5 pb-3 sm:pl-[100px]">
                          <Field label="Adults / room">
                            <Stepper
                          dense
                          value={pick.adults}
                          min={1}
                          max={type.maxAdults}
                          onChange={(value) => setPick(type.code, { adults: value })}
                          label={`${type.name} adults per room`} />
                        
                          </Field>
                          <Field label="Children / room">
                            <Stepper
                          dense
                          value={pick.children}
                          min={0}
                          max={3}
                          onChange={(value) => setPick(type.code, { children: value })}
                          label={`${type.name} children per room`} />
                        
                          </Field>
                          <Field label={rateMode === 'code' ? 'Rate code' : 'Manual rate'}>
                            {rateMode === 'code' ?
                        <SelectInput
                          dense
                          aria-label={`${type.name} rate code`}
                          value={pick.rateCode}
                          onChange={(event) => setPick(type.code, { rateCode: event.target.value })}
                          className="w-28">
                          
                                {rateCodes.map((rateCode) =>
                          <option key={rateCode.code} value={rateCode.code}>
                                    {rateCode.code}
                                  </option>
                          )}
                              </SelectInput> :

                        <input
                          aria-label={`${type.name} manual rate`}
                          inputMode="numeric"
                          value={pick.manualRate}
                          onChange={(event) =>
                          setPick(type.code, { manualRate: event.target.value.replace(/\D/g, '') })
                          }
                          className="h-8 w-32 rounded-lg border border-slate-200 bg-white px-2 text-right text-[13px] tabular-nums text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />

                        }
                          </Field>
                          {overbookBy > 0 &&
                      <p className="flex h-8 items-center gap-1.5 text-[11px] font-medium text-amber-700">
                              <AlertTriangleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              Overbooks {type.code} by {overbookBy}
                            </p>
                      }
                          <div className="ml-auto text-right">
                            <p className="text-[11px] tabular-nums text-ink-muted">
                              {pick.qty} × {rate.toLocaleString('en-US')} × {pluralize(nights, 'night')}
                            </p>
                            <p className="text-[13px] font-semibold tabular-nums text-ink">
                              {formatVnd(pick.qty * rate * nights)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                  }
                  </AnimatePresence>
                </li>);

          })}
          </ul>
        }
      </div>
    </DialogShell>);

}

function AvailabilityBadge({ available }: {available: number;}) {
  if (available > 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        {available} available
      </span>);

  }
  if (available === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400" aria-hidden="true" />
        Sold out
      </span>);

  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">
      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
      Overbooked {Math.abs(available)}
    </span>);

}
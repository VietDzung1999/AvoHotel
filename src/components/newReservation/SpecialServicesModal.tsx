import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ConciergeBellIcon, LockIcon, PlusIcon, SearchIcon, Trash2Icon } from 'lucide-react';
import { Checkbox } from '../Checkbox';
import { DialogShell } from './DialogShell';
import {
  CodeBadge,
  Field,
  Segmented,
  SelectInput,
  Stepper,
  TextInput,
  iconButton,
  primaryButton,
  secondaryButton } from
'./formPrimitives';
import { serviceCatalog } from '../../data/newReservation';
import type { BookingService, ServiceFrequency, ServiceItem } from '../../types/newReservation';
import { formatStayDate, formatVnd, pluralize, serviceLineTotal, serviceNights, stayDates } from '../../utils/booking';

type SpecialServicesModalProps = {
  initial: BookingService[];
  arrival: string;
  nights: number;
  onClose: () => void;
  onSave: (services: BookingService[]) => void;
};

type ServiceOptions = Record<string, {openPrice: boolean;breakdown: boolean;}>;

const unitLabel: Record<ServiceItem['unit'], string> = { night: '/ night', stay: '/ stay', item: '/ item' };
const uid = () => Math.random().toString(36).slice(2, 10);

export function SpecialServicesModal({ initial, arrival, nights, onClose, onSave }: SpecialServicesModalProps) {
  const dates = stayDates(arrival, nights);
  const [items, setItems] = useState<BookingService[]>(() =>
  initial.map((item) => dates.includes(item.startDate) ? item : { ...item, startDate: arrival })
  );
  const [search, setSearch] = useState('');
  const [options, setOptions] = useState<ServiceOptions>(() =>
  Object.fromEntries(serviceCatalog.map((service) => [service.code, { openPrice: service.openPrice, breakdown: service.breakdown }]))
  );

  const catalog = useMemo(() => {
    const term = search.trim().toLowerCase();
    return serviceCatalog.filter(
      (service) => !term || service.code.toLowerCase().includes(term) || service.name.toLowerCase().includes(term)
    );
  }, [search]);

  const total = items.reduce((sum, item) => sum + serviceLineTotal(item, arrival, nights), 0);

  const add = (service: ServiceItem) =>
  setItems((previous) => {
    if (previous.some((item) => item.code === service.code)) {
      return previous.map((item) => item.code === service.code ? { ...item, quantity: item.quantity + 1 } : item);
    }
    return [
    ...previous,
    {
      id: uid(),
      code: service.code,
      name: service.name,
      price: service.price,
      quantity: 1,
      frequency: service.unit === 'night' ? 'nightly' : 'once',
      startDate: arrival,
      ...options[service.code]
    }];

  });

  const update = (id: string, patch: Partial<BookingService>) =>
  setItems((previous) => previous.map((item) => item.id === id ? { ...item, ...patch } : item));

  const toggleOption = (code: string, key: 'openPrice' | 'breakdown') => {
    const value = !options[code][key];
    setOptions((previous) => ({ ...previous, [code]: { ...previous[code], [key]: value } }));
    setItems((previous) => previous.map((item) => item.code === code ? { ...item, [key]: value } : item));
  };

  return (
    <DialogShell
      title="Special services"
      subtitle={`Attach extras to this stay · ${formatStayDate(arrival, 'd MMM')} – ${pluralize(nights, 'night')}`}
      width="max-w-6xl"
      tall
      bodyClassName="grid overflow-y-auto md:grid-cols-2 md:overflow-hidden"
      onClose={onClose}
      footer={
      <>
          <p className="text-[13px] text-ink-muted">
            {pluralize(items.length, 'service')} ·{' '}
            <span className="font-semibold tabular-nums text-ink">{formatVnd(total)}</span>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className={secondaryButton}>
              Cancel
            </button>
            <button type="button" onClick={() => onSave(items)} className={primaryButton}>
              Save Services
            </button>
          </div>
        </>
      }>
      
      <section aria-label="Service catalog" className="flex min-h-0 flex-col border-slate-200 md:border-r">
        <div className="shrink-0 border-b border-slate-200 px-5 py-3">
          <label className="relative block">
            <span className="sr-only">Search services</span>
            <SearchIcon
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
              aria-hidden="true" />
            
            <TextInput
              type="search"
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by code or name"
              className="pl-8" />
            
          </label>
        </div>
        <ul className="scroll-thin min-h-0 flex-1 space-y-2 overflow-y-auto bg-slate-50 px-5 py-3">
          {catalog.length === 0 &&
          <li className="py-8 text-center text-[13px] text-ink-muted">No services match “{search}”.</li>
          }
          {catalog.map((service) => {
            const added = items.find((item) => item.code === service.code);
            const option = options[service.code];
            return (
              <li key={service.code} className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-start gap-2.5">
                  <CodeBadge code={service.code} className="w-9" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-[13px] font-medium text-ink">
                      <span className="truncate">{service.name}</span>
                      {added &&
                      <span className="shrink-0 rounded-full bg-brand-50 px-1.5 text-[11px] font-semibold text-brand-700">
                          ×{added.quantity}
                        </span>
                      }
                    </p>
                    <p className="text-[12px] tabular-nums text-ink-muted">
                      {formatVnd(service.price)} <span className="text-ink-faint">{unitLabel[service.unit]}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => add(service)}
                    aria-label={`Add ${service.name}`}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[12px] font-medium text-ink transition-colors duration-150 ease-out hover:border-brand-300 hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
                    
                    <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    Add
                  </button>
                </div>
                <div className="mt-2 flex gap-4 pl-[46px]">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] text-ink-muted">
                    <Checkbox
                      checked={option.openPrice}
                      label={`${service.name} open price`}
                      onChange={() => toggleOption(service.code, 'openPrice')} />
                    
                    Open Price
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] text-ink-muted">
                    <Checkbox
                      checked={option.breakdown}
                      label={`${service.name} breakdown`}
                      onChange={() => toggleOption(service.code, 'breakdown')} />
                    
                    Breakdown
                  </label>
                </div>
              </li>);

          })}
        </ul>
      </section>

      <section aria-label="Selected services" className="flex min-h-0 flex-col border-t border-slate-200 md:border-t-0">
        <div className="flex h-[61px] shrink-0 items-center justify-between border-b border-slate-200 px-5">
          <h3 className="text-[13px] font-semibold text-ink">
            Selected services <span className="font-normal text-ink-muted">· {items.length}</span>
          </h3>
          {items.length > 0 &&
          <button
            type="button"
            onClick={() => setItems([])}
            className="rounded-md text-[12px] font-medium text-ink-muted transition-colors duration-150 ease-out hover:text-rose-600">
            
              Clear all
            </button>
          }
        </div>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-5 py-3">
          {items.length === 0 ?
          <div className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 text-center">
              <ConciergeBellIcon className="h-5 w-5 text-ink-faint" aria-hidden="true" />
              <p className="mt-2 text-[13px] font-medium text-ink">No services selected</p>
              <p className="mt-0.5 text-[12px] text-ink-muted">Add items from the catalog to price them here.</p>
            </div> :

          <ul className="space-y-2">
              <AnimatePresence initial={false}>
                {items.map((item) => {
                const itemNights = serviceNights(item, arrival, nights);
                return (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="rounded-lg border border-slate-200 p-3">
                    
                      <div className="flex items-center gap-2">
                        <CodeBadge code={item.code} />
                        <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">{item.name}</p>
                        <span className="text-[13px] font-semibold tabular-nums text-ink">
                          {formatVnd(serviceLineTotal(item, arrival, nights))}
                        </span>
                        <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => setItems((previous) => previous.filter((entry) => entry.id !== item.id))}
                        className={`${iconButton} hover:text-rose-600`}>
                        
                          <Trash2Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-2.5 grid grid-cols-2 items-end gap-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_minmax(0,1fr)]">
                        <Field label="Unit price" htmlFor={`price-${item.id}`}>
                          <div className="relative">
                            <TextInput
                            id={`price-${item.id}`}
                            inputMode="numeric"
                            readOnly={!item.openPrice}
                            value={item.openPrice ? String(item.price) : item.price.toLocaleString('en-US')}
                            onChange={(event) => update(item.id, { price: Number(event.target.value.replace(/\D/g, '')) || 0 })}
                            className="pr-7 text-right tabular-nums" />
                          
                            {!item.openPrice &&
                          <LockIcon
                            className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-ink-faint"
                            aria-label="Fixed price" />

                          }
                          </div>
                        </Field>
                        <Field label="Qty">
                          <Stepper
                          value={item.quantity}
                          min={1}
                          max={20}
                          onChange={(value) => update(item.id, { quantity: value })}
                          label={`${item.name} quantity`} />
                        
                        </Field>
                        <Field label="Applies">
                          <Segmented<ServiceFrequency>
                          ariaLabel={`${item.name} frequency`}
                          value={item.frequency}
                          onChange={(frequency) => update(item.id, { frequency })}
                          options={[
                          { value: 'once', label: 'Once' },
                          { value: 'nightly', label: 'Nightly' }]
                          } />
                        
                        </Field>
                        <Field label={item.frequency === 'nightly' ? 'From' : 'On'} htmlFor={`date-${item.id}`}>
                          <SelectInput
                          id={`date-${item.id}`}
                          value={item.startDate}
                          onChange={(event) => update(item.id, { startDate: event.target.value })}>
                          
                            {dates.map((date) =>
                          <option key={date} value={date}>
                                {formatStayDate(date, 'EEE d MMM')}
                              </option>
                          )}
                          </SelectInput>
                        </Field>
                      </div>
                      <p className="mt-2 text-[11px] tabular-nums text-ink-muted">
                        {item.price.toLocaleString('en-US')} × {item.quantity}
                        {item.frequency === 'nightly' && ` × ${pluralize(itemNights, 'night')}`}
                        {item.breakdown && ' · Posted as breakdown'}
                      </p>
                    </motion.li>);

              })}
              </AnimatePresence>
            </ul>
          }
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3">
          <span className="text-[13px] font-medium text-ink">Total special services</span>
          <span className="text-[15px] font-semibold tabular-nums text-ink">{formatVnd(total)}</span>
        </div>
      </section>
    </DialogShell>);

}
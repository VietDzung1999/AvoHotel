import React from 'react';
import { ArrowRightIcon, CalendarRangeIcon, InfoIcon, LockIcon } from 'lucide-react';
import { DatePicker } from '../DatePicker';
import { Card, Field, PillToggle, Stepper } from './formPrimitives';
import { stayFlagOptions } from '../../data/newReservation';
import type { StayFlags } from '../../types/newReservation';
import { formatStayDate, pluralize } from '../../utils/booking';

type StayCardProps = {
  arrival: string;
  nights: number;
  departure: string;
  flags: StayFlags;
  lockArrival?: boolean;
  onArrival: (value: string) => void;
  onNights: (value: number) => void;
  onDeparture: (value: string) => void;
  onToggleFlag: (key: keyof StayFlags) => void;
};

export function StayCard({
  arrival,
  nights,
  departure,
  flags,
  lockArrival = false,
  onArrival,
  onNights,
  onDeparture,
  onToggleFlag
}: StayCardProps) {
  const waivedReason = flags.complimentary ? 'Complimentary' : flags.houseUse ? 'House Use' : null;

  return (
    <Card title="Stay dates" icon={CalendarRangeIcon}>
      <div className="grid grid-cols-2 items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Field label="Arrival" required>
          {lockArrival ? (
            <div className="flex h-9 items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[12.5px] font-medium text-ink-muted">
              <span>{formatStayDate(arrival, 'dd/MM/yyyy')}</span>
              <span className="inline-flex items-center gap-1 rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
                <LockIcon className="h-2.5 w-2.5" aria-hidden="true" />
                Locked
              </span>
            </div>
          ) : (
            <DatePicker dense value={arrival} onChange={onArrival} ariaLabel="Arrival date" />
          )}
        </Field>
        <Field
          label="Nights"
          className="order-3 col-span-2 sm:order-none sm:col-span-1 lg:order-3 lg:col-span-2 xl:order-none xl:col-span-1">
          
          <Stepper value={nights} onChange={onNights} min={1} max={60} label="Nights" />
        </Field>
        <Field label="Departure" required>
          <DatePicker dense value={departure} onChange={onDeparture} ariaLabel="Departure date" />
        </Field>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[12px] text-ink-muted">
        {formatStayDate(arrival, 'EEE d MMM')}
        <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
        {formatStayDate(departure, 'EEE d MMM yyyy')}
        <span className="text-slate-300">·</span>
        <span className="font-medium text-ink">{pluralize(nights, 'night')}</span>
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
        {stayFlagOptions.map((option) =>
        <PillToggle
          key={option.key}
          label={option.label}
          checked={flags[option.key]}
          onChange={() => onToggleFlag(option.key)} />

        )}
      </div>
      {waivedReason &&
      <p className="mt-2.5 flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1.5 text-[12px] text-amber-800">
          <InfoIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Room charges are waived for {waivedReason} stays. Services still post.
        </p>
      }
    </Card>);

}
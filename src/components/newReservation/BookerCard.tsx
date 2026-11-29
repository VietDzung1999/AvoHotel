import React, { useState } from 'react';
import { StickyNoteIcon, UserRoundIcon } from 'lucide-react';
import { Combobox } from '../newAgent/Combobox';
import { Card, Field, SelectInput, TextInput, borderFor, controlClass } from './formPrimitives';
import { companies, statusOptions } from '../../data/newReservation';
import type { BookerInfo, ReservationErrors, ReservationStatus } from '../../types/newReservation';

type BookerCardProps = {
  booker: BookerInfo;
  onChange: (patch: Partial<BookerInfo>) => void;
  quickBook: boolean;
  errors: ReservationErrors;
};

export function BookerCard({ booker, onChange, quickBook, errors }: BookerCardProps) {
  const [notesOpen, setNotesOpen] = useState(Boolean(booker.notes));
  const statusDot = statusOptions.find((option) => option.value === booker.status)?.dot ?? 'bg-slate-400';

  return (
    <Card title="Booker information" icon={UserRoundIcon}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Booker name" required error={errors.bookerName} htmlFor="booker-name">
          <TextInput
            id="booker-name"
            value={booker.name}
            invalid={Boolean(errors.bookerName)}
            onChange={(event) => onChange({ name: event.target.value })}
            placeholder="Full name"
            autoComplete="off" />
          
        </Field>
        <Field label="Status" required htmlFor="booker-status">
          <SelectInput
            id="booker-status"
            value={booker.status}
            onChange={(event) => onChange({ status: event.target.value as ReservationStatus })}
            leading={<span className={`h-2 w-2 rounded-full ${statusDot}`} />}>
            
            {statusOptions.map((option) =>
            <option key={option.value} value={option.value}>
                {option.value}
              </option>
            )}
          </SelectInput>
        </Field>
        {!quickBook &&
        <>
            <Field label="Phone" htmlFor="booker-phone">
              <TextInput
              id="booker-phone"
              type="tel"
              value={booker.phone}
              onChange={(event) => onChange({ phone: event.target.value })}
              placeholder="+84" />
            
            </Field>
            <Field label="Email" htmlFor="booker-email">
              <TextInput
              id="booker-email"
              type="email"
              value={booker.email}
              onChange={(event) => onChange({ email: event.target.value })}
              placeholder="name@company.com" />
            
            </Field>
          </>
        }
        <Field label="Company" required error={errors.company}>
          <Combobox
            value={booker.company}
            onChange={(value) => onChange({ company: value })}
            options={companies}
            ariaLabel="Company"
            placeholder="Search company"
            inputClassName={`h-9 ${controlClass} ${borderFor(Boolean(errors.company))}`} />
          
        </Field>
        {!quickBook &&
        <Field label="Address" htmlFor="booker-address">
            <TextInput
            id="booker-address"
            value={booker.address}
            onChange={(event) => onChange({ address: event.target.value })}
            placeholder="Street, district, city" />
          
          </Field>
        }
      </div>

      {!quickBook &&
      <div className="mt-3 border-t border-slate-100 pt-3">
          {notesOpen ?
        <Field label="Notes" htmlFor="booker-notes">
              <textarea
            id="booker-notes"
            rows={2}
            autoFocus={!booker.notes}
            value={booker.notes}
            onChange={(event) => onChange({ notes: event.target.value })}
            placeholder="Arrival time, preferences, billing instructions…"
            className={`resize-none py-2 ${controlClass} border-slate-200`} />
          
            </Field> :

        <button
          type="button"
          onClick={() => setNotesOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md text-[12px] font-medium text-brand transition-colors duration-150 ease-out hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
          
              <StickyNoteIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Add booking note
            </button>
        }
        </div>
      }
    </Card>);

}
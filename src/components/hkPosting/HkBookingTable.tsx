import React from 'react';
import { SearchXIcon, CheckIcon } from 'lucide-react';
import type { HkBooking } from '../../data/hkPosting';

const statusTone: Record<HkBooking['sts'], string> = {
  IH: 'border-brand-200 bg-brand-50 text-brand-700',
  ARR: 'border-amber-200 bg-amber-50 text-amber-700',
  DO: 'border-rose-200 bg-rose-50 text-rose-600',
  CO: 'border-slate-200 bg-slate-100 text-ink-muted'
};

type ColumnKey = keyof HkBooking | 'sts';

const columns: {key: ColumnKey;label: string;}[] = [
{ key: 'sts', label: 'Sts' },
{ key: 'folio', label: 'Folio#' },
{ key: 'conf', label: 'Conf#' },
{ key: 'title', label: 'Title' },
{ key: 'name', label: 'Name' },
{ key: 'rate', label: 'Rate' },
{ key: 'vip', label: 'VIP' },
{ key: 'room', label: 'Rm' },
{ key: 'type', label: 'Type' },
{ key: 'booked', label: 'Booked' },
{ key: 'arrival', label: 'Arrival' },
{ key: 'departure', label: 'Departure' },
{ key: 'pax', label: '#Gst' },
{ key: 'shr', label: 'Shr' },
{ key: 'mcfl', label: 'MCFL' },
{ key: 'group', label: 'Group' },
{ key: 'company', label: 'Company' },
{ key: 'sales', label: 'Sales' },
{ key: 'bkSts', label: 'BkSts' },
{ key: 'nat', label: 'NAT' },
{ key: 'comp', label: 'Comp' },
{ key: 'hu', label: 'HU' },
{ key: 'bookTime', label: 'Book Time' },
{ key: 'notice', label: 'Notice' }];


const booleanColumns: ColumnKey[] = ['shr', 'comp', 'hu'];

function ReadOnlyCheck({ checked, label }: {checked: boolean;label: string;}) {
  return (
    <span
      role="img"
      aria-label={`${label}: ${checked ? 'yes' : 'no'}`}
      className={`flex h-4 w-4 items-center justify-center rounded border ${
      checked ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white'}`
      }>
      
      {checked && <CheckIcon className="h-3 w-3" strokeWidth={3} aria-hidden="true" />}
    </span>);

}

type HkBookingTableProps = {
  bookings: HkBooking[];
  selectedId?: string;
  onSelect: (booking: HkBooking) => void;
};

export function HkBookingTable({ bookings, selectedId, onSelect }: HkBookingTableProps) {
  if (bookings.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-10 text-center">
        <SearchXIcon className="h-7 w-7 text-ink-faint" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">No booking matches this search</p>
        <p className="text-xs text-ink-muted">Search by guest name, room, folio or confirmation number.</p>
      </div>);

  }

  return (
    <div className="scroll-thin min-h-0 flex-1 overflow-auto">
      <table className="w-full min-w-[1800px] border-collapse text-left">
        <caption className="sr-only">Booking history. Select a row to load its minibar postings.</caption>
        <thead className="sticky top-0 z-10">
          <tr className="bg-brand-100">
            {columns.map((column) =>
            <th
              key={column.key}
              scope="col"
              className="whitespace-nowrap border-b-2 border-brand-300 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-brand-800">
              
                {column.label}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => {
            const isSelected = selectedId === booking.id;
            return (
              <tr
                key={booking.id}
                role="button"
                tabIndex={0}
                aria-label={`Show minibar postings for room ${booking.room}, ${booking.name}`}
                aria-current={isSelected ? 'true' : undefined}
                onClick={() => onSelect(booking)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(booking);
                  }
                }}
                className={`cursor-pointer border-b border-slate-300 outline-none transition-colors duration-150 ease-out focus-visible:bg-brand-100 ${
                isSelected ?
                'bg-brand-100 shadow-[inset_3px_0_0_0_#1c7dad]' :
                booking.dummy ?
                'bg-amber-50' :
                'bg-white hover:bg-brand-50'}`
                }>
                
                {columns.map((column) => {
                  if (column.key === 'sts') {
                    return (
                      <td key="sts" className="whitespace-nowrap px-3 py-1.5">
                        <span
                          className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-semibold ${statusTone[booking.sts]}`}>
                          
                          {booking.sts}
                        </span>
                      </td>);

                  }

                  if (booleanColumns.includes(column.key)) {
                    return (
                      <td key={column.key} className="whitespace-nowrap px-3 py-1.5">
                        <ReadOnlyCheck
                          checked={booking[column.key as 'shr' | 'comp' | 'hu']}
                          label={`${column.label} for folio ${booking.folio}`} />
                        
                      </td>);

                  }

                  const value = booking[column.key as keyof HkBooking] as string;
                  const emphasised = column.key === 'name' || column.key === 'room';
                  return (
                    <td key={column.key} className="whitespace-nowrap px-3 py-1.5">
                      <span
                        className={`text-[13px] tabular-nums ${
                        column.key === 'room' ?
                        'font-semibold text-brand' :
                        emphasised ?
                        'font-semibold text-ink' :
                        value === '-' ?
                        'text-ink-faint' :
                        'text-ink'}`
                        }>
                        
                        {value}
                      </span>
                    </td>);

                })}
              </tr>);

          })}
        </tbody>
      </table>
    </div>);

}
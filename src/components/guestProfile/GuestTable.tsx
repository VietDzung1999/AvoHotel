import React from 'react';
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon, CakeIcon } from 'lucide-react';
import { guestDisplayName, guestLocation, isBirthdayToday, isEmptyValue, type GuestRecord } from '../../data/guestProfiles';
import type { SortKey, SortState } from '../../hooks/useGuestDirectory';
import { GuestAvatar } from './GuestAvatar';

type GuestTableProps = {
  guests: GuestRecord[];
  activeId: string | null;
  sort: SortState;
  onSort: (key: SortKey) => void;
  onOpen: (guest: GuestRecord) => void;
};

type Column = {label: string;sortKey?: SortKey;align?: 'right';};

const columns: Column[] = [
{ label: 'Phone' },
{ label: 'Email' },
{ label: 'D.O.Birth' },
{ label: 'City / Country' },
{ label: 'Stays', sortKey: 'stays', align: 'right' },
{ label: 'Last visit', sortKey: 'lastVisit' },
{ label: 'Total revenue', sortKey: 'revenue', align: 'right' },
{ label: 'Passport' },
{ label: 'Language' },
{ label: 'Notes' }];


const dash = (value: string) => isEmptyValue(value) ? <span className="text-ink-faint">—</span> : value;

const headCell = 'gp-head whitespace-nowrap border-b border-brand-100 px-3 py-2 text-left text-[11px] font-semibold text-brand-700';

function SortButton({ label, sortKey, sort, onSort, align }: {label: string;sortKey: SortKey;sort: SortState;onSort: (key: SortKey) => void;align?: 'right';}) {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDownIcon : sort.dir === 'asc' ? ArrowUpIcon : ArrowDownIcon;
  return (
    <button
      type="button"
      onClick={() => onSort(sortKey)}
      className={`inline-flex items-center gap-1 rounded transition-colors duration-150 hover:text-brand ${align === 'right' ? 'flex-row-reverse' : ''}`}>
      
      {label}
      <Icon className={`h-3 w-3 ${active ? 'text-brand' : 'text-brand-300'}`} aria-hidden="true" />
    </button>);

}

/**
 * List view — free horizontal scroll (no frozen columns), opaque sticky header so rows never
 * overlap it, slim scrollbars, and soft row hover in both light and dark mode.
 */
export function GuestTable({ guests, activeId, sort, onSort, onOpen }: GuestTableProps) {
  const ariaSort = (key?: SortKey) =>
  key && sort.key === key ? sort.dir === 'asc' ? 'ascending' : 'descending' : undefined;

  return (
    <div className="gp-scroll h-full overflow-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[1200px] border-separate border-spacing-0 text-[12px]">
        <thead className="sticky top-0 z-20">
          <tr>
            <th scope="col" aria-sort={ariaSort('name')} className={headCell}>
              <SortButton label="Guest" sortKey="name" sort={sort} onSort={onSort} />
            </th>
            {columns.map((column) =>
            <th
              key={column.label}
              scope="col"
              aria-sort={ariaSort(column.sortKey)}
              className={`${headCell} ${column.align === 'right' ? 'text-right' : ''}`}>
              
                {column.sortKey ?
              <SortButton label={column.label} sortKey={column.sortKey} sort={sort} onSort={onSort} align={column.align} /> :

              column.label
              }
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => {
            const isActive = guest.id === activeId;
            const birthday = isBirthdayToday(guest);
            const cell = `border-b border-slate-200 px-3 py-1.5 transition-colors duration-150 ${isActive ? 'gp-row-active' : 'gp-row'}`;
            return (
              <tr
                key={guest.id}
                tabIndex={0}
                onClick={() => onOpen(guest)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    onOpen(guest);
                  }
                }}
                className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand">
                
                <td className={cell}>
                  <span className="flex items-center gap-2">
                    <GuestAvatar guest={guest} size="sm" />
                    <span className="max-w-[12rem] truncate font-semibold text-ink">{guestDisplayName(guest)}</span>
                    {birthday && <CakeIcon className="h-3.5 w-3.5 shrink-0 text-pink-500" aria-label="Birthday today" />}
                  </span>
                </td>
                <td className={`${cell} whitespace-nowrap tabular-nums text-ink`}>{dash(guest.phone)}</td>
                <td className={`${cell} max-w-[13rem] truncate text-ink`}>{dash(guest.email)}</td>
                <td className={`${cell} whitespace-nowrap tabular-nums ${birthday ? 'font-semibold text-pink-600' : 'text-ink'}`}>{dash(guest.dob)}</td>
                <td className={`${cell} max-w-[10rem] truncate text-ink`}>{dash(guestLocation(guest))}</td>
                <td className={`${cell} text-right font-semibold tabular-nums text-ink`}>
                  {guest.totalStays || <span className="font-normal text-ink-faint">0</span>}
                </td>
                <td className={`${cell} whitespace-nowrap tabular-nums text-ink`}>{dash(guest.lastVisit)}</td>
                <td className={`${cell} whitespace-nowrap text-right tabular-nums text-ink`}>
                  {guest.totalRevenue === '0' ? <span className="text-ink-faint">0</span> : guest.totalRevenue}
                </td>
                <td className={`${cell} whitespace-nowrap tabular-nums text-ink`}>{dash(guest.passport)}</td>
                <td className={`${cell} whitespace-nowrap text-ink`}>{dash(guest.language)}</td>
                <td className={`${cell} max-w-[14rem] truncate text-ink-muted`} title={guest.notes}>
                  {guest.notes || <span className="text-ink-faint">—</span>}
                </td>
              </tr>);

          })}
        </tbody>
      </table>
    </div>);

}
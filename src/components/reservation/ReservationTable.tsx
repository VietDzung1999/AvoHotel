import React from 'react';
import { CornerDownRightIcon, UsersIcon, SearchXIcon } from 'lucide-react';
import type { ReservationRow, ReservationSubGuest } from '../../data/reservations';
import { ConfidentialBadge } from '../ConfidentialBadge';

export type ReservationViewMode = 'reservation' | 'guest';

const statusTone: Record<ReservationRow['sts'], string> = {
  IH: 'border-brand-200 bg-brand-50 text-brand-700',
  ARR: 'border-teal-200 bg-teal-50 text-teal-700',
  DO: 'border-[#f472a2]/40 bg-[#f472a2]/10 text-[#d6407e]',
  CI: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  CXL: 'border-slate-200 bg-slate-100 text-ink-muted'
};

type Column = {
  key: string;
  label: string;
  cell: (row: ReservationRow, guestName?: string) => React.ReactNode;
  guestCell?: (guest: ReservationSubGuest, row?: ReservationRow) => React.ReactNode;
};

const text = (value: React.ReactNode) => <span className="text-[13px] text-ink">{value}</span>;
const num = (value: React.ReactNode) => <span className="text-[13px] tabular-nums text-ink">{value}</span>;
const faint = (value: string) =>
<span className={value === '-' ? 'text-[13px] text-ink-faint' : 'text-[13px] text-ink'}>{value}</span>;


const columns: Column[] = [
{
  key: 'sts',
  label: 'STS',
  cell: (row) =>
  <span
    className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-semibold ${statusTone[row.sts]}`}>
    
        {row.sts}
      </span>

},
{ key: 'folio', label: 'Folio#', cell: (row) => num(row.folio) },
{ key: 'conf', label: 'Conf#', cell: (row) => num(row.conf) },
{
  key: 'name',
  label: 'Name',
  cell: (row, guestName) =>
  guestName ?
  <span className="text-[13px] font-semibold text-ink">{guestName}</span> :

  <span className="flex items-center gap-2">
          {row.confidential && <ConfidentialBadge size="xs" />}
          <span className="text-[13px] font-semibold text-ink">{row.name}</span>
          <span className="flex items-center gap-0.5 text-[11px] text-ink-muted">
            <UsersIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {row.pax}
          </span>
        </span>,

  guestCell: (guest) =>
  <span className="flex items-center gap-1.5 pl-3 text-xs text-ink-muted">
        <CornerDownRightIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
        {guest.name}
      </span>

},
{ key: 'rate', label: 'Rate', cell: (row) => num(row.rate) },
{ key: 'vip', label: 'VIP', cell: (row) => faint(row.vip) },
{
  key: 'rm',
  label: 'RM',
  cell: (row) => <span className="text-[13px] font-semibold tabular-nums text-brand">{row.room}</span>
},
{ key: 'type', label: 'Type', cell: (row) => text(row.type) },
{ key: 'booked', label: 'Booked', cell: (row) => text(row.booked) },
{
  key: 'arrival',
  label: 'Arrival',
  cell: (row) => num(row.arrival),
  guestCell: (guest) => <span className="text-xs tabular-nums text-ink-muted">{guest.arrival}</span>
},
{
  key: 'departure',
  label: 'Departure',
  cell: (row) => num(row.departure),
  guestCell: (guest) => <span className="text-xs tabular-nums text-ink-muted">{guest.departure}</span>
},
{
  key: 'occupancy',
  label: 'ADT/CHL/E',
  cell: (row) => num(`${row.adt}/${row.chl}/${row.enf}`)
},
{ key: 'shr', label: 'SHR', cell: (row) => num(row.shr) },
{ key: 'mcflsp', label: 'MCFLSP', cell: (row) => num(row.mcflsp) },
{ key: 'group', label: 'Group', cell: (row) => faint(row.group) },
{
  key: 'company',
  label: 'Company',
  cell: (row) => text(row.company),
  guestCell: (guest) => <span className="text-xs text-ink-muted">{guest.company}</span>
},
{ key: 'sales', label: 'Sales', cell: (row) => text(row.sales) },
{
  key: 'bksts',
  label: 'BKSTS',
  cell: (row) => <span className="text-[13px] text-ink">{row.bkSts}</span>,
  guestCell: (guest) => <span className="text-xs text-ink-muted">{guest.bkSts}</span>
},
{ key: 'nat', label: 'NAT', cell: (row) => faint(row.nat) },
{
  key: 'comp',
  label: 'COMP',
  cell: (row) => <span className="text-[13px] font-medium text-sky-600">{row.comp}</span>
},
{
  key: 'hu',
  label: 'HU',
  cell: (row) => <span className="text-[13px] font-medium text-amber-600">{row.hu}</span>
},
{ key: 'arrTime', label: 'Arr Time', cell: (row) => num(row.arrTime) },
{ key: 'deptTime', label: 'Dept Time', cell: (row) => num(row.deptTime) },
{
  key: 'bookTime',
  label: 'Book Time',
  cell: (row) => num(row.bookTime),
  guestCell: (guest) => <span className="text-xs tabular-nums text-ink-muted">{guest.bookTime}</span>
},
{
  key: 'adt',
  label: 'ADT',
  cell: (row) => <span className="text-[13px] font-medium tabular-nums text-brand">{row.adt}</span>
},
{ key: 'chl', label: 'CHL', cell: (row) => num(row.chl) },
{ key: 'enf', label: 'ENF', cell: (row) => num(row.enf) },
{ key: 'specials', label: 'Specials', cell: (row) => faint(row.specials) },
{ key: 'notice', label: 'Notice', cell: (row) => faint(row.notice) }];


type Entry = {key: string;row: ReservationRow;guestName?: string;};

type ReservationTableProps = {
  rows: ReservationRow[];
  mode: ReservationViewMode;
  selectedId?: string;
  onSelect: (row: ReservationRow) => void;
};

function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      <SearchXIcon className="h-7 w-7 text-ink-faint" strokeWidth={1.5} aria-hidden="true" />
      <p className="text-sm font-semibold text-ink">No reservations match this filter</p>
      <p className="text-xs text-ink-muted">Try a different counter or clear the search.</p>
    </div>);

}

export function ReservationTable({ rows, mode, selectedId, onSelect }: ReservationTableProps) {
  if (rows.length === 0) return <EmptyState />;

  const entries: Entry[] =
  mode === 'guest' ?
  rows.flatMap((row) =>
  row.guests.length > 0 ?
  row.guests.map((guest, index) => ({
    key: `${row.id}-guest-${index}`,
    row,
    guestName: guest.name
  })) :
  [{ key: row.id, row, guestName: row.name }]
  ) :
  rows.map((row) => ({ key: row.id, row }));

  const rowClass = (row: ReservationRow, isSelected: boolean) =>
  isSelected ?
  'bg-brand-100/70' :
  row.flagged ?
  'bg-orange-50/70 hover:bg-brand-100/60' :
  'bg-white hover:bg-brand-100/60';

  return (
    <div className="min-h-0 flex-1 overflow-hidden">
      <div className="scroll-thin h-full overflow-auto">
        <table className="w-full min-w-[2400px] border-collapse text-left">
          <caption className="sr-only">
            {mode === 'guest' ? 'Reservations by guest name.' : 'Reservations by room.'} Select a row to open its
            booking detail.
          </caption>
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
            {entries.map(({ key, row, guestName }) => {
              const isSelected = selectedId === row.id;
              return (
                <React.Fragment key={key}>
                  <tr
                    tabIndex={0}
                    role="button"
                    aria-label={`Open booking detail for room ${row.room}, ${guestName ?? row.name}`}
                    onClick={() => onSelect(row)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSelect(row);
                      }
                    }}
                    className={`cursor-pointer border-b border-slate-300 outline-none transition-colors duration-150 ease-out ${rowClass(
                      row,
                      isSelected
                    )} focus-visible:bg-brand-100/70`}>
                    
                    {columns.map((column) =>
                    <td key={column.key} className="whitespace-nowrap px-3 py-2">
                        {column.cell(row, guestName)}
                      </td>
                    )}
                  </tr>
                  {mode === 'reservation' &&
                  row.guests.map((guest, index) =>
                  <tr
                    key={`${row.id}-${guest.name}-${index}`}
                    className={`border-b border-dashed border-slate-300 ${
                    row.flagged ? 'bg-orange-50/40' : 'bg-slate-50/60'}`
                    }>
                    
                        {columns.map((column) =>
                    <td key={column.key} className="whitespace-nowrap px-3 py-1.5">
                            {column.guestCell ? column.guestCell(guest, row) : null}
                          </td>
                    )}
                      </tr>
                  )}
                </React.Fragment>);

            })}
          </tbody>
        </table>
      </div>
    </div>);

}
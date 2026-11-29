import React from 'react';
import { MoreVerticalIcon, PlusCircleIcon, UserIcon } from 'lucide-react';
import { housekeepingStatusStyles, type HousekeepingRoom } from '../../data/housekeeping';
import { Checkbox } from '../Checkbox';

type RoomStatusCardProps = {
  room: HousekeepingRoom;
  selected: boolean;
  onToggle: () => void;
};

export function RoomStatusCard({ room, selected, onToggle }: RoomStatusCardProps) {
  return (
    <li
      className={`flex flex-col rounded-xl border bg-white p-3 transition-colors ${
      selected ? 'border-brand ring-1 ring-brand-200' : 'border-slate-200'}`
      }>
      
      <div className="flex items-center gap-2">
        <Checkbox checked={selected} label={`Select room ${room.number}`} onChange={onToggle} />
        <span className="text-base font-semibold text-ink">{room.number}</span>
        <span
          className={`ml-auto rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
          housekeepingStatusStyles[room.hkStatus]}`
          }>
          
          {room.hkStatus}
        </span>
        <button
          type="button"
          aria-label={`Actions for room ${room.number}`}
          className="flex h-6 w-6 items-center justify-center rounded text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink">
          
          <MoreVerticalIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
        <div className="min-w-0">
          <dt className="font-semibold uppercase tracking-wide text-ink-faint">Type</dt>
          <dd className="truncate text-[13px] text-ink">{room.type}</dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-wide text-ink-faint">Sys</dt>
          <dd className="text-[13px] text-ink">{room.sys}</dd>
        </div>
        <div className="col-span-2">
          <dt className="font-semibold uppercase tracking-wide text-ink-faint">Status</dt>
          <dd className="text-[13px] text-ink">{room.status}</dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-wide text-ink-faint">Last dept</dt>
          <dd className="text-[13px] tabular-nums text-ink">{room.lastDept}</dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-wide text-ink-faint">Next arr</dt>
          <dd className="text-[13px] tabular-nums text-ink">{room.nextArr}</dd>
        </div>
      </dl>

      <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
        <span className="text-[11px] text-ink-muted">Tags:</span>
        <button
          type="button"
          className="flex items-center gap-1 rounded-md border border-dashed border-slate-300 px-2 py-1 text-[11px] text-ink-muted transition-colors hover:border-brand-300 hover:text-brand">
          
          <PlusCircleIcon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          Tag
        </button>
      </div>

      {room.tag &&
      <p className="mt-2 flex items-center gap-1.5 rounded-md border-l-2 border-amber-400 bg-amber-50 px-2 py-1.5 text-[11px] text-amber-700">
          <UserIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          {room.tag}
        </p>
      }
    </li>);

}
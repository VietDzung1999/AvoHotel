import React from 'react';
import { CakeIcon, TriangleAlertIcon } from 'lucide-react';
import {
  discrepancyStyles,
  guestDisplayName,
  hkStateStyles,
  roomHasBirthday,
  type WorksheetRoom } from
'../../data/worksheet';
import { CleaningIcon, OccupancyStatus } from './statusIcons';
import { BlockedRoomOverlay, isBlockedStatus } from '../BlockedRoomOverlay';
import { ConfidentialBadge, ConfidentialGuestName } from '../ConfidentialBadge';

type RoomTileProps = {
  room: WorksheetRoom;
  selected: boolean;
  onSelect: () => void;
};

/** One room in the worksheet grid: HK state dot, FO status, guest, tags and service line. */
export function RoomTile({ room, selected, onSelect }: RoomTileProps) {
  const state = hkStateStyles[room.hkState];
  const birthday = roomHasBirthday(room);
  const leadGuest = room.guests[0];
  const visibleTags = room.tags.slice(0, 2);
  const hiddenTags = room.tags.length - visibleTags.length;
  const assignee = room.cleaningBy?.staff ?? room.attendant;

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        title={`${room.number} · ${room.hkState} · ${room.occupancy}`}
        className={`relative flex h-full w-full flex-col gap-1.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${
        selected ?
        'border-brand bg-white ring-2 ring-brand-200' :
        room.confidential ?
        'border-transparent bg-red-50/50 shadow-md hover:border-brand-300' :
        'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50'}`
        }>
        
        <span className="flex min-h-[1.5rem] items-center gap-2">
          <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${state.dot}`} aria-label={room.hkState} />
          <span className="text-[15px] font-bold leading-none tabular-nums text-ink">{room.number}</span>
          {room.confidential && <ConfidentialBadge />}
          <span className="ml-auto truncate text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
            {room.roomType}
          </span>
        </span>

        <span className="flex items-center gap-1.5">
          {isBlockedStatus(room.occupancy) ?
          <span className="min-h-[1.1rem]" aria-hidden="true" /> :

          <OccupancyStatus occupancy={room.occupancy} />
          }
          <span className="ml-auto flex shrink-0 items-center gap-1">
            {room.discrepancy &&
            <span
              className={`inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-[9.5px] font-bold uppercase ring-1 ${
              discrepancyStyles[room.discrepancy].chip}`
              }>
              
                <TriangleAlertIcon className="h-3 w-3" aria-hidden="true" />
                {discrepancyStyles[room.discrepancy].label}
              </span>
            }
          </span>
        </span>

        <span className="flex min-h-[1.05rem] items-center gap-1 text-[11.5px] text-ink">
          {room.pax > 0 && leadGuest &&
          <>
              <span className="tabular-nums text-ink-faint">({room.pax})</span>
              {room.confidential ?
            <ConfidentialGuestName /> :

            <span className="truncate">{guestDisplayName(leadGuest)}</span>
            }
              {birthday &&
            <CakeIcon className="ml-auto h-3.5 w-3.5 shrink-0 text-pink-500" aria-label="Birthday today" />
            }
            </>
          }
        </span>

        <span className="flex items-center justify-between gap-1 text-[10.5px] tabular-nums text-ink-muted">
          <span>{room.arrival}</span>
          <span>{room.departure}</span>
        </span>

        {room.tags.length > 0 &&
        <span className="flex flex-wrap items-center gap-1">
            {visibleTags.map((tag) =>
          <span key={tag} className="rounded bg-slate-100 px-1 py-0.5 text-[9.5px] font-semibold text-ink-muted">
                {tag}
              </span>
          )}
            {hiddenTags > 0 && <span className="text-[9.5px] font-semibold text-ink-faint">+{hiddenTags}</span>}
          </span>
        }

        <span className="mt-auto flex min-h-[1.15rem] items-center gap-1 border-t border-slate-100 pt-1.5 text-[10.5px] text-ink-muted">
          <span className="truncate">{assignee ?? ''}</span>
          {room.cleaning && <CleaningIcon className="ml-auto h-4 w-4" />}
        </span>

        {isBlockedStatus(room.occupancy) && <BlockedRoomOverlay status={room.occupancy} />}
      </button>
    </li>);

}
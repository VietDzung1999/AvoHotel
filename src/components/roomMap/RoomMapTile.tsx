import React from 'react';
import {
  BanIcon,
  CakeIcon,
  CalendarCheckIcon,
  CircleXIcon,
  ConciergeBellIcon,
  CrownIcon,
  DoorOpenIcon,
  LogInIcon,
  LogOutIcon,
  MailIcon,
  TagIcon,
  UserSquareIcon } from
'lucide-react';
import { hkStateStyles } from '../../data/worksheet';
import { BlockedRoomOverlay, isBlockedStatus } from '../BlockedRoomOverlay';
import { hasBooking, isBlocked, statusStyles, type MapRoom, type RoomMapStatus } from '../../data/roomMap';

import { ConfidentialBadge, ConfidentialIcon, ConfidentialSeal } from '../ConfidentialBadge';
import { SpecialServiceIcon } from './SpecialServiceIcon';
import { RoomCardMenu, type RoomMenuAction } from './RoomCardMenu';

export { ConfidentialBadge, ConfidentialIcon };

export const statusIcons: Record<RoomMapStatus, typeof LogInIcon> = {
  Reservation: CalendarCheckIcon,
  'Expected Arrival': LogInIcon,
  'In House': UserSquareIcon,
  'Due Out': LogOutIcon,
  Vacant: DoorOpenIcon,
  'Out of Order': BanIcon,
  'Out of Inventory': CircleXIcon
};

export function StatusLabel({ status }: {status: RoomMapStatus;}) {
  const Icon = statusIcons[status];
  return (
    <span className={`inline-flex min-w-0 items-center gap-1 text-[11.5px] font-semibold ${statusStyles[status].text}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{status}</span>
    </span>);

}

/** Service markers shown on the status row. */
export function ServiceMarkers({ room }: {room: MapRoom;}) {
  return (
    <span className="flex shrink-0 items-center gap-1">
      {room.vip && <CrownIcon className="h-3.5 w-3.5 text-amber-500" aria-label="VIP" />}
      {room.specialRequest && <SpecialServiceIcon className="h-3.5 w-3.5" />}
      {room.messages > 0 && <MailIcon className="h-3.5 w-3.5 text-brand" aria-label={`${room.messages} messages`} />}
      {room.tagCount > 0 &&
      <span
        className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-ink-muted"
        title={`${room.tagCount} room tags`}>
        
          <TagIcon className="h-3 w-3" aria-hidden="true" />
          {room.tagCount}
        </span>
      }
    </span>);

}

/** Guest line — confidential rooms hide the name on the map; the booking panel still shows it. */
export function GuestLine({ room, size = 'sm' }: {room: MapRoom;size?: 'sm' | 'md';}) {
  const text = size === 'md' ? 'text-[12px]' : 'text-[11.5px]';
  return (
    <span className={`flex min-h-[1.05rem] min-w-0 items-center gap-1 ${text} text-ink`}>
      {room.guest &&
      <>
          <span className="tabular-nums text-ink-faint">({room.pax})</span>
          {room.confidential ?
        <span className="truncate font-bold tracking-[0.2em] text-red-300" aria-label="Guest name hidden">
              ••••••••
            </span> :

        <span className={`truncate ${size === 'md' ? 'font-semibold' : ''}`}>{room.guest}</span>
        }
          {room.birthday &&
        <CakeIcon className="ml-auto h-3.5 w-3.5 shrink-0 text-pink-500" aria-label="Birthday today" />
        }
        </>
      }
    </span>);

}

/** Veil + status pill for OOO / OOI rooms. */
export function BlockedOverlay({ room, rounded = 'rounded-lg' }: {room: MapRoom;rounded?: string;}) {
  if (!isBlockedStatus(room.status)) return null;
  return <BlockedRoomOverlay status={room.status} rounded={rounded} />;
}

type RoomMapTileProps = {
  room: MapRoom;
  selected: boolean;
  onSelect: (room: MapRoom) => void;
  onMenuAction?: (action: RoomMenuAction, room: MapRoom) => void;
};

/**
 * Grid tile — same reading order as the Worksheet tile:
 * HK dot + room + room type code → status → guest (+ birthday) → stay dates.
 * Confidential rooms get a soft red wash, a corner seal and a masked guest name.
 */
export function RoomMapTile({ room, selected, onSelect, onMenuAction }: RoomMapTileProps) {
  const tone = statusStyles[room.status];
  const blocked = isBlocked(room);

  const body =
  <>
      <span className={`absolute inset-y-0 left-0 w-1 rounded-l-lg ${tone.accent}`} aria-hidden="true" />

      <span className="flex min-h-[1.25rem] items-center gap-1.5">
        <span
        className={`h-3 w-3 shrink-0 rounded-full ${hkStateStyles[room.hkState].dot}`}
        title={`HK: ${room.hkState}`}
        aria-label={`HK status ${room.hkState}`} />
      
        <span className="text-[15px] font-bold leading-none tabular-nums text-ink">{room.number}</span>
        <span
        className={`ml-auto shrink-0 text-[10px] font-semibold uppercase tracking-wide text-ink-muted ${
        room.confidential && !blocked ? 'mr-5' : ''}`
        }
        title={room.roomType.name}>
        
          {room.roomType.code}
        </span>
        {onMenuAction && <RoomCardMenu room={room} onAction={onMenuAction} />}
      </span>

      {blocked ?
    <span className="min-h-[3.4rem]" aria-hidden="true" /> :

    <>
          <span className="flex items-center gap-1.5">
            <StatusLabel status={room.status} />
            <span className="ml-auto">
              <ServiceMarkers room={room} />
            </span>
          </span>

          <GuestLine room={room} />

          <span className="flex min-h-[0.95rem] items-center justify-between gap-1 text-[10.5px] tabular-nums text-ink-muted">
            {room.arrival &&
        <>
                <span>{room.arrival}</span>
                <span>{room.departure}</span>
              </>
        }
          </span>
        </>
    }

      {blocked && <BlockedOverlay room={room} />}
      {!blocked && room.confidential && <ConfidentialSeal />}
    </>;


  const base = 'relative flex h-full w-full min-w-0 flex-col gap-1 rounded-lg border py-2 pl-3 pr-2 text-left';
  const frame = room.confidential ? 'border-red-100 bg-red-50/40 shadow-sm' : 'border-slate-200 bg-white';

  return (
    <li title={`${room.number} · ${room.roomType.name} · ${room.status}${room.confidential ? ' · Confidential' : ''}`}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(room)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(room);
          }
        }}
        aria-pressed={selected}
        aria-label={`Open room ${room.number}`}
        className={`${base} cursor-pointer transition-colors ${
          selected
            ? 'border-brand bg-white ring-2 ring-brand-200'
            : `${frame} hover:border-brand-300 hover:bg-brand-50`
        }`}
      >
        {body}
      </div>
    </li>);

}
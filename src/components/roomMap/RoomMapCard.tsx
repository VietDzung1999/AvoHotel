import { hkStateStyles } from '../../data/worksheet';
import { isBlocked, statusStyles, type MapRoom } from '../../data/roomMap';
import { BlockedOverlay, GuestLine, ServiceMarkers, StatusLabel } from './RoomMapTile';
import { RoomCardMenu, type RoomMenuAction } from './RoomCardMenu';
import { ConfidentialSeal } from '../ConfidentialBadge';

type RoomMapCardProps = {
  room: MapRoom;
  selected: boolean;
  onSelect: (room: MapRoom) => void;
  onMenuAction?: (action: RoomMenuAction, room: MapRoom) => void;
};

/** Split card: a tinted room block on the left, guest and stay dates on the right. */
export function RoomMapCard({ room, selected, onSelect, onMenuAction }: RoomMapCardProps) {
  const tone = statusStyles[room.status];
  const blocked = isBlocked(room);

  const body =
  <>
      <span
      className={`relative flex w-[6.5rem] shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-l-xl px-2 py-2.5 ${tone.panel}`}>
      
        <span className={`absolute inset-y-0 left-0 w-1 ${tone.accent}`} aria-hidden="true" />
        <span className="flex items-center gap-1.5">
          <span
          className={`h-3 w-3 shrink-0 rounded-full ${hkStateStyles[room.hkState].dot}`}
          title={`HK: ${room.hkState}`}
          aria-label={`HK status ${room.hkState}`} />
        
          <span className="text-xl font-bold leading-none tabular-nums text-ink">{room.number}</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted" title={room.roomType.name}>
          {room.roomType.code}
        </span>
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-1 px-2.5 py-2">
        <span className="flex min-h-[1.25rem] items-center gap-2">
          {!blocked && <StatusLabel status={room.status} />}
          <span className={`ml-auto flex items-center gap-1 ${room.confidential && !blocked ? 'mr-5' : ''}`}>
            <ServiceMarkers room={room} />
            {onMenuAction && <RoomCardMenu room={room} onAction={onMenuAction} />}
          </span>
        </span>
        {blocked ?
      <span className="min-h-[2.2rem]" aria-hidden="true" /> :

      <>
            <GuestLine room={room} size="md" />
            <span className="mt-auto min-h-[1rem] text-[11px] tabular-nums text-ink-muted">
              {room.arrival && `${room.arrival} → ${room.departure}`}
            </span>
          </>
      }
      </span>

      {blocked && <BlockedOverlay room={room} rounded="rounded-xl" />}
      {!blocked && room.confidential && <ConfidentialSeal />}
    </>;


  const base = 'relative flex h-full w-full min-w-0 rounded-xl border text-left';
  const frame = room.confidential ? 'border-red-100 bg-red-50/40 shadow-sm' : 'border-slate-200 bg-white';

  return (
    <li>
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
          selected ? 'border-brand bg-white ring-2 ring-brand-200' : `${frame} hover:border-brand-300`
        }`}
      >
        {body}
      </div>
    </li>);

}
import React, { useEffect, useRef, useState } from 'react';
import {
  BanIcon,
  BrushIcon,
  CalendarPlusIcon,
  CheckIcon,
  CircleCheckIcon,
  CircleXIcon,
  FileTextIcon,
  LogOutIcon,
  MailIcon,
  MoreVerticalIcon,
  PencilIcon,
  ReceiptIcon,
  SparklesIcon,
  SprayCanIcon,
  UserPlusIcon,
  WrenchIcon
} from 'lucide-react';
import { isBlocked, type MapRoom } from '../../data/roomMap';
import type { HkState } from '../../data/worksheet';

export type RoomMenuAction =
  | 'new-booking'
  | 'walk-in'
  | 'check-in'
  | 'check-out'
  | 'change-folio'
  | 'posting'
  | 'messages'
  | 'reg-card'
  | 'make-ooo'
  | 'make-ooi'
  | 'cancel-block'
  | 'maintenance-detail'
  | 'hk-inspected'
  | 'hk-clean'
  | 'hk-dirty'
  | 'hk-touchup';

type RoomCardMenuProps = {
  room: MapRoom;
  onAction: (action: RoomMenuAction, room: MapRoom) => void;
};

const hkOptions: { state: HkState; action: RoomMenuAction; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { state: 'Inspected', action: 'hk-inspected', label: 'Set Inspected', Icon: CheckIcon },
  { state: 'Clean', action: 'hk-clean', label: 'Set Clean', Icon: BrushIcon },
  { state: 'Dirty', action: 'hk-dirty', label: 'Set Dirty', Icon: SprayCanIcon },
  { state: 'TouchUp', action: 'hk-touchup', label: 'Set TouchUp', Icon: SparklesIcon }
];

export function RoomCardMenu({ room, onAction }: RoomCardMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const blocked = isBlocked(room);
  const isVacant = room.status === 'Vacant';
  const isArriving = room.status === 'Expected Arrival' || room.status === 'Reservation';
  const isStaying = room.status === 'In House' || room.status === 'Due Out';

  const run = (action: RoomMenuAction, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpen(false);
    onAction(action, room);
  };

  return (
    <div ref={wrapRef} className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-label={`Actions for room ${room.number}`}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex h-6 w-6 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink"
      >
        <MoreVerticalIcon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-7 z-40 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl"
        >
          {blocked ? (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={(e) => run('maintenance-detail', e)}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
              >
                <WrenchIcon className="h-3.5 w-3.5 text-ink-muted" />
                Maintenance Details
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={(e) => run('cancel-block', e)}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                <CircleXIcon className="h-3.5 w-3.5" />
                Cancel OOO/OOI
              </button>
            </>
          ) : (
            <>
              {hkOptions
                .filter((opt) => opt.state !== room.hkState)
                .map((opt) => (
                  <button
                    key={opt.action}
                    type="button"
                    role="menuitem"
                    onClick={(e) => run(opt.action, e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <opt.Icon className="h-3.5 w-3.5 text-ink-muted" />
                    {opt.label}
                  </button>
                ))}

              <div className="my-1 border-t border-slate-100" />

              {isVacant && (
                <>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('new-booking', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-brand hover:bg-brand-50"
                  >
                    <CalendarPlusIcon className="h-3.5 w-3.5" />
                    New Booking
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('walk-in', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-teal-700 hover:bg-teal-50"
                  >
                    <UserPlusIcon className="h-3.5 w-3.5" />
                    Walk-In
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('make-ooo', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"
                  >
                    <BanIcon className="h-3.5 w-3.5" />
                    Make OOO
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('make-ooi', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <WrenchIcon className="h-3.5 w-3.5" />
                    Make OOI
                  </button>
                </>
              )}

              {isArriving && (
                <>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('check-in', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-brand hover:bg-brand-50"
                  >
                    <CircleCheckIcon className="h-3.5 w-3.5" />
                    Check In
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('change-folio', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <PencilIcon className="h-3.5 w-3.5 text-ink-muted" />
                    Change Folio (Edit)
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('messages', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <MailIcon className="h-3.5 w-3.5 text-ink-muted" />
                    Guest Messages
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('reg-card', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <FileTextIcon className="h-3.5 w-3.5 text-ink-muted" />
                    Registration Card
                  </button>
                </>
              )}

              {isStaying && (
                <>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('change-folio', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <PencilIcon className="h-3.5 w-3.5 text-ink-muted" />
                    Change Folio (Edit)
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('posting', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-violet-700 hover:bg-violet-50"
                  >
                    <ReceiptIcon className="h-3.5 w-3.5" />
                    Post Item (HK/Minibar)
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('messages', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <MailIcon className="h-3.5 w-3.5 text-ink-muted" />
                    Guest Messages
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('reg-card', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium text-ink hover:bg-slate-50"
                  >
                    <FileTextIcon className="h-3.5 w-3.5 text-ink-muted" />
                    Registration Card
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => run('check-out', e)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <LogOutIcon className="h-3.5 w-3.5" />
                    Check Out
                  </button>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

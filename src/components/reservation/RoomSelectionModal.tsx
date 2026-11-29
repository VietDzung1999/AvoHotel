import React, { useState } from 'react';
import { BedDoubleIcon, LayersIcon } from 'lucide-react';
import { ModalShell } from './ModalShell';
import { Checkbox, type CheckboxTone } from '../Checkbox';
import { formatVnd, type StayRoom } from '../../data/reservations';

export type ModalTone = 'brand' | 'rose' | 'violet';

type ToneStyle = {
  badge: string;
  confirm: string;
  selected: string;
  banner: string;
  checkbox: CheckboxTone;
};

/** Each action carries its own colour so a check-in dialog never reads like a cancellation. */
const toneStyles: Record<ModalTone, ToneStyle> = {
  brand: {
    badge: 'bg-brand text-white',
    confirm: 'bg-brand hover:bg-brand-600',
    selected: 'border-brand bg-brand-50/60',
    banner: 'border-brand-200 bg-brand-50 text-brand-800',
    checkbox: 'brand'
  },
  rose: {
    badge: 'bg-rose-600 text-white',
    confirm: 'bg-rose-600 hover:bg-rose-700',
    selected: 'border-rose-400 bg-rose-50',
    banner: 'border-rose-200 bg-rose-50 text-rose-700',
    checkbox: 'rose'
  },
  violet: {
    badge: 'bg-violet-600 text-white',
    confirm: 'bg-violet-600 hover:bg-violet-700',
    selected: 'border-violet-500 bg-violet-50',
    banner: 'border-violet-200 bg-violet-50 text-violet-800',
    checkbox: 'violet'
  }
};

type RoomSelectionModalProps = {
  actionLabel: string;
  actionIcon?: React.ComponentType<{className?: string;strokeWidth?: number;}>;
  tone?: ModalTone;
  groupCode: string;
  rooms: StayRoom[];
  onConfirm: (rooms: StayRoom[]) => void;
  onClose: () => void;
};

/** Group bookings apply an action to one, several, or all rooms. */
export function RoomSelectionModal({
  actionLabel,
  actionIcon: ActionIcon = LayersIcon,
  tone = 'brand',
  groupCode,
  rooms,
  onConfirm,
  onClose
}: RoomSelectionModalProps) {
  const [selected, setSelected] = useState<string[]>(rooms.map((room) => room.id));
  const allSelected = selected.length === rooms.length;
  const style = toneStyles[tone];

  const toggle = (id: string) =>
  setSelected((prev) => prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]);

  return (
    <ModalShell
      label={`${actionLabel} · group booking`}
      title={`Select rooms to ${actionLabel.toLowerCase()}`}
      subtitle={`${groupCode} · ${rooms.length} rooms in this booking`}
      width="max-w-xl"
      badge={
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.badge}`}>
          <ActionIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
      }
      onClose={onClose}
      footer={
      <>
          <button
          type="button"
          onClick={onClose}
          className="flex h-9 items-center rounded-xl border border-slate-200 px-3.5 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:bg-slate-50">
          
            Cancel
          </button>
          <button
          type="button"
          disabled={selected.length === 0}
          onClick={() => onConfirm(rooms.filter((room) => selected.includes(room.id)))}
          className={`flex h-9 items-center rounded-xl px-4 text-sm font-semibold text-white transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-ink-faint ${style.confirm}`}>
          
            {actionLabel} {selected.length} room{selected.length === 1 ? '' : 's'}
          </button>
        </>
      }>
      
      <div className="p-5">
        <p className={`mb-3 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${style.banner}`}>
          <ActionIcon className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          {actionLabel} applies only to the rooms you tick below.
        </p>

        <label className="flex cursor-pointer items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2">
          <Checkbox
            checked={allSelected}
            label="Select all rooms"
            tone={style.checkbox}
            onChange={() => setSelected(allSelected ? [] : rooms.map((room) => room.id))} />
          
          <span className="text-xs font-semibold text-ink">Select all rooms</span>
          <span className="ml-auto text-[11px] text-ink-muted">
            {selected.length} of {rooms.length} selected
          </span>
        </label>

        <ul className="mt-2.5 space-y-2">
          {rooms.map((room) => {
            const isSelected = selected.includes(room.id);
            const serviceTotal = room.services.reduce((total, service) => total + service.amount, 0);
            return (
              <li key={room.id}>
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors duration-150 ease-out ${
                  isSelected ? style.selected : 'border-slate-200 bg-white hover:border-slate-300'}`
                  }>
                  
                  <span className="mt-0.5">
                    <Checkbox
                      checked={isSelected}
                      label={`Room ${room.roomNo}`}
                      tone={style.checkbox}
                      onChange={() => toggle(room.id)} />
                    
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <BedDoubleIcon className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />
                      <span className="text-sm font-bold text-ink">
                        {room.roomNo} · {room.typeName}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
                        {room.status}
                      </span>
                    </span>
                    <span className="mt-1 block text-[11px] tabular-nums text-ink-muted">
                      {room.arrival} → {room.departure} · {room.nights} night{room.nights > 1 ? 's' : ''} ·{' '}
                      {room.guests.length > 0 ? `${room.guests.length} guest on file` : 'no guest assigned'}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-xs font-bold tabular-nums text-ink">
                      {formatVnd(room.roomCharge + serviceTotal)}
                    </span>
                    <span className="block text-[10px] text-ink-muted">{room.rateCode}</span>
                  </span>
                </label>
              </li>);

          })}
        </ul>
      </div>
    </ModalShell>);

}
import React from 'react';
import { Trash2Icon } from 'lucide-react';
import { GuestList } from './GuestList';
import { CodeBadge, Field, SelectInput, Stepper, Switch, iconButton } from './formPrimitives';
import { rateCodes, roomTypes } from '../../data/newReservation';
import type { BookingRoom, RoomActions } from '../../types/newReservation';
import { formatVnd, pluralize } from '../../utils/booking';

type RoomCardProps = {
  room: BookingRoom;
  index: number;
  nights: number;
  takenNumbers: string[];
  actions: RoomActions;
};

export function RoomCard({ room, index, nights, takenNumbers, actions }: RoomCardProps) {
  const type = roomTypes.find((item) => item.code === room.typeCode);
  const maxAdults = type?.maxAdults ?? 2;
  const roomLabel = `room ${index + 1}`;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-3" aria-label={`Room ${index + 1}`}>
      <header className="flex items-center gap-2">
        <CodeBadge code={room.typeCode} />
        <h3 className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink">{type?.name}</h3>
        <span className="text-[13px] font-semibold tabular-nums text-ink">{formatVnd(room.rate * nights)}</span>
        <button
          type="button"
          aria-label={`Remove ${roomLabel}`}
          onClick={() => actions.removeRoom(room.id)}
          className={`${iconButton} hover:text-rose-600`}>
          
          <Trash2Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </header>

      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_auto] items-end gap-2">
        <Field label="Room no." htmlFor={`room-number-${room.id}`}>
          <SelectInput
            id={`room-number-${room.id}`}
            value={room.roomNumber}
            onChange={(event) => actions.setRoomNumber(room.id, event.target.value)}>
            
            <option value="">Unassigned</option>
            {type?.roomNumbers.map((number) => {
              const isTaken = takenNumbers.includes(number);
              return (
                <option key={number} value={number} disabled={isTaken}>
                  {number}{isTaken ? ' (Occupied)' : ''}
                </option>
              );
            })}
          </SelectInput>
        </Field>
        <Field label="Adults">
          <Stepper
            value={room.adults}
            min={1}
            max={maxAdults}
            onChange={(value) => actions.setCount(room.id, 'adult', value)}
            label={`Adults in ${roomLabel}`} />
          
        </Field>
        <Field label="Children">
          <Stepper
            value={room.children}
            min={0}
            max={3}
            onChange={(value) => actions.setCount(room.id, 'child', value)}
            label={`Children in ${roomLabel}`} />
          
        </Field>
      </div>

      <div className="mt-2.5">
        <GuestList
          guests={room.guests}
          onRename={(guestId, name) => actions.renameGuest(room.id, guestId, name)}
          onRemove={(guestId) => actions.removeGuest(room.id, guestId)} />
        
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg bg-slate-50 px-3 py-2">
        <SelectInput
          dense
          aria-label={`Rate code for ${roomLabel}`}
          value={room.rateCode}
          onChange={(event) => actions.setRateCode(room.id, event.target.value)}
          className="w-24">
          
          {rateCodes.map((rate) =>
          <option key={rate.code} value={rate.code}>
              {rate.code}
            </option>
          )}
        </SelectInput>
        <label className="flex items-center gap-2 text-[12px] font-medium text-ink-muted">
          <Switch
            checked={room.override}
            onChange={() => actions.toggleOverride(room.id)}
            label={`Override rate for ${roomLabel}`} />
          
          Override
        </label>
        <div className="ml-auto flex items-center gap-1.5">
          <input
            aria-label={`Nightly rate for ${roomLabel}`}
            inputMode="numeric"
            value={room.override ? String(room.rate) : room.rate.toLocaleString('en-US')}
            readOnly={!room.override}
            onChange={(event) => actions.setRate(room.id, Number(event.target.value.replace(/\D/g, '')) || 0)}
            className={`h-8 w-28 rounded-lg border px-2 text-right text-[13px] font-medium tabular-nums focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100 ${
            room.override ? 'border-brand-200 bg-white text-ink' : 'border-transparent bg-transparent text-ink-muted'}`
            } />
          
          <span className="whitespace-nowrap text-[11px] text-ink-muted">₫ × {pluralize(nights, 'night')}</span>
        </div>
      </div>
    </article>);

}
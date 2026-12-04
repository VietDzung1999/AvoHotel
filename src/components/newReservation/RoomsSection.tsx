import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BedDoubleIcon, PlusIcon } from 'lucide-react';
import { RoomCard } from './RoomCard';
import { Card } from './formPrimitives';
import type { BookingRoom, RoomActions } from '../../types/newReservation';

type RoomsSectionProps = {
  rooms: BookingRoom[];
  nights: number;
  actions: RoomActions;
  error?: string;
  unavailableNumbers?: string[];
  onOpenPicker: () => void;
  onAddAnother: () => void;
};

export function RoomsSection({
  rooms,
  nights,
  actions,
  error,
  unavailableNumbers = [],
  onOpenPicker,
  onAddAnother
}: RoomsSectionProps) {
  return (
    <Card
      title="Rooms"
      icon={BedDoubleIcon}
      meta={
      <span className="rounded-full bg-slate-100 px-1.5 text-[11px] font-semibold tabular-nums text-ink-muted">
          {rooms.length}
        </span>
      }
      actions={
      <button
        type="button"
        onClick={onOpenPicker}
        className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-lg bg-brand px-2.5 text-[12px] font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 focus-visible:ring-offset-1">
        
          <PlusIcon className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          Select Room Types
        </button>
      }
      bodyClassName="p-3">
      
      {rooms.length === 0 ?
      <div
        className={`flex flex-col items-center rounded-lg border border-dashed px-4 py-6 text-center ${
        error ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200'}`
        }>
        
          <BedDoubleIcon className="h-5 w-5 text-ink-faint" aria-hidden="true" />
          <p className="mt-2 text-[13px] font-medium text-ink">No rooms on this booking</p>
          <p className={`mt-0.5 text-[12px] ${error ? 'text-rose-600' : 'text-ink-muted'}`}>
            {error ?? 'Pick room types and quantities to start.'}
          </p>
        </div> :

      <ul className="space-y-2.5">
          <AnimatePresence initial={false}>
            {rooms.map((room, index) =>
          <motion.li
            key={room.id}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}>
            
                <RoomCard
              room={room}
              index={index}
              nights={nights}
              actions={actions}
              takenNumbers={[
                ...rooms.filter((other) => other.id !== room.id).map((other) => other.roomNumber),
                ...unavailableNumbers.filter((num) => num !== room.roomNumber)
              ]} />
            
              </motion.li>
          )}
          </AnimatePresence>
        </ul>
      }

      <button
        type="button"
        onClick={onAddAnother}
        className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 text-[12px] font-medium text-ink-muted transition-colors duration-150 ease-out hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
        
        <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Add Another Room
      </button>
    </Card>);

}
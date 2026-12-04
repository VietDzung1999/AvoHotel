import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  CircleCheckIcon,
  CopyIcon,
  PencilIcon,
  Trash2Icon,
  BrushIcon,
  CalculatorIcon,
  RotateCcwIcon,
  LogOutIcon,
  XIcon } from
'lucide-react';
import { RoomSelectionModal, type ModalTone } from './RoomSelectionModal';
import type { FooterState, StayRoom } from '../../data/reservations';

export type BookingActionKey =
'check-in' |
'check-out' |
'hk-post' |
'cashier' |
'cancel-ci' |
'cancel-co' |
'copy' |
'cancel' |
'edit';

type ActionKey = BookingActionKey;

type ActionSpec = {
  label: string;
  icon: React.ComponentType<{className?: string;strokeWidth?: number;}>;
  tone: 'primary' | 'default' | 'danger';
  /** Colour accent applied to secondary buttons so each action is recognisable at a glance. */
  accent?: string;
  /** Colour identity carried into the group room-selection dialog. */
  modalTone?: ModalTone;
  message: string;
  /** On a group booking the action first asks which rooms it applies to. */
  perRoom?: boolean;
};

const actions: Record<ActionKey, ActionSpec> = {
  'check-in': {
    label: 'Check In',
    icon: CircleCheckIcon,
    tone: 'primary',
    modalTone: 'brand',
    message: 'Guest checked in · room key issued',
    perRoom: true
  },
  'check-out': {
    label: 'Check Out',
    icon: LogOutIcon,
    tone: 'primary',
    modalTone: 'brand',
    message: 'Guest checked out · folio closed',
    perRoom: true
  },
  'hk-post': {
    label: 'HK Post',
    icon: BrushIcon,
    tone: 'default',
    accent: 'border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100',
    message: 'Housekeeping posting opened'
  },
  cashier: {
    label: 'Cashier',
    icon: CalculatorIcon,
    tone: 'default',
    accent: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
    message: 'Cashier folio opened'
  },
  'cancel-ci': {
    label: 'Cancel C/I',
    icon: RotateCcwIcon,
    tone: 'danger',
    modalTone: 'rose',
    message: 'Check-in reversed',
    perRoom: true
  },
  'cancel-co': {
    label: 'Cancel C/O',
    icon: RotateCcwIcon,
    tone: 'danger',
    modalTone: 'rose',
    message: 'Check-out reversed',
    perRoom: true
  },
  copy: {
    label: 'Copy',
    icon: CopyIcon,
    tone: 'default',
    accent: 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100',
    modalTone: 'violet',
    message: 'Reservation copied to a new booking',
    perRoom: true
  },
  cancel: {
    label: 'Cancel',
    icon: Trash2Icon,
    tone: 'danger',
    modalTone: 'rose',
    message: 'Reservation cancellation started',
    perRoom: true
  },
  edit: {
    label: 'Edit',
    icon: PencilIcon,
    tone: 'default',
    accent: 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100',
    message: 'Reservation opened for editing'
  }
};

/** Which actions the front desk may take, per booking state. */
const actionsByState: Record<FooterState, ActionKey[]> = {
  'arriving-today': ['check-in', 'copy', 'cancel', 'edit'],
  'in-house': ['hk-post', 'cashier', 'copy', 'edit'],
  'check-in': ['hk-post', 'cashier', 'cancel-ci', 'copy', 'edit'],
  'checkin-online': ['check-in', 'copy', 'cancel', 'edit'],
  'check-out': ['cancel-co', 'copy', 'edit'],
  'due-out': ['check-out', 'cancel-co', 'copy', 'edit'],
  cancel: ['copy']
};

type BookingFooterActionsProps = {
  state: FooterState;
  isGroup: boolean;
  groupCode: string;
  rooms: StayRoom[];
  onClose: () => void;
  onAction?: (key: BookingActionKey, selectedRooms: StayRoom[]) => void;
};

export function BookingFooterActions({ state, isGroup, groupCode, rooms, onClose, onAction }: BookingFooterActionsProps) {
  const [pending, setPending] = useState<ActionKey | null>(null);
  const keys = actionsByState[state];
  const primary = keys.filter((key) => actions[key].tone === 'primary');
  const secondary = keys.filter((key) => actions[key].tone === 'default');
  const danger = keys.filter((key) => actions[key].tone === 'danger');

  const run = (key: ActionKey) => {
    const action = actions[key];
    if (isGroup && action.perRoom && rooms.length > 1) {
      setPending(key);
      return;
    }
    if (onAction) {
      onAction(key, rooms);
      return;
    }
    toast.success(action.message);
  };

  const pendingAction = pending ? actions[pending] : null;

  return (
    <>
      <footer className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2 sm:px-4">
        {primary.map((key) => {
          const action = actions[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => run(key)}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 text-[13px] font-semibold text-white shadow-sm transition-colors duration-150 ease-out hover:bg-brand-600">
              
              <action.icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              {action.label}
            </button>);

        })}

        {secondary.map((key) => {
          const action = actions[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => run(key)}
              title={action.label}
              className={`flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-[13px] font-semibold transition-colors duration-150 ease-out ${
              action.accent ?? 'border-slate-200 bg-white text-ink hover:bg-slate-50'}`
              }>
              
              <action.icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden sm:inline">{action.label}</span>
            </button>);

        })}

        {danger.map((key) => {
          const action = actions[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => run(key)}
              title={action.label}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 text-[13px] font-semibold text-rose-600 transition-colors duration-150 ease-out hover:bg-rose-100">
              
              <action.icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden sm:inline">{action.label}</span>
            </button>);

        })}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking detail"
          className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-ink-muted transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-ink">
          
          <XIcon className="h-4 w-4" aria-hidden="true" />
        </button>
      </footer>

      <AnimatePresence>
        {pending && pendingAction &&
        <RoomSelectionModal
          actionLabel={pendingAction.label}
          tone={pendingAction.modalTone ?? 'brand'}
          actionIcon={pendingAction.icon}
          groupCode={groupCode}
          rooms={rooms}
          onClose={() => setPending(null)}
          onConfirm={(selected) => {
            if (onAction && pending) {
              onAction(pending, selected);
              setPending(null);
              return;
            }
            toast.success(
              `${pendingAction.message} · ${selected.length} room${selected.length === 1 ? '' : 's'} (${selected.
              map((room) => room.roomNo).
              join(', ')})`
            );
            setPending(null);
          }} />

        }
      </AnimatePresence>
    </>);

}
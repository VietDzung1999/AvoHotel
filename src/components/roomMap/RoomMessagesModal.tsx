import React, { useState } from 'react';
import { MailIcon, PlusIcon, Trash2Icon, XIcon } from 'lucide-react';
import type { MapRoom } from '../../data/roomMap';
import type { RoomMessage } from '../../services/roomMapStore';

type RoomMessagesModalProps = {
  room: MapRoom;
  messages: RoomMessage[];
  onClose: () => void;
  onAddMessage: (roomNumber: string, caller: string, message: string) => void;
  onDeleteMessage: (roomNumber: string, messageId: string) => void;
};

export function RoomMessagesModal({
  room,
  messages,
  onClose,
  onAddMessage,
  onDeleteMessage
}: RoomMessagesModalProps) {
  const [caller, setCaller] = useState('Front Desk');
  const [text, setText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddMessage(room.number, caller.trim() || 'Front Desk', text.trim());
    setText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Guest messages for room ${room.number}`}
        className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand">
              <MailIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-ink">Guest Messages · Room {room.number}</h2>
              <p className="text-xs text-ink-muted">{room.guestName ?? room.guest ?? 'Guest'}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-slate-200/60 hover:text-ink"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </header>

        <div className="scroll-thin flex-1 space-y-2 overflow-y-auto p-5">
          {messages.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-200 py-6 text-center text-xs text-ink-muted">
              No messages for this room yet.
            </p>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] text-ink-muted">
                    <span className="font-semibold text-ink">{m.caller}</span>
                    <span>&bull;</span>
                    <span>{m.timeEntered}</span>
                    <span>&bull;</span>
                    <span>by {m.clerk}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink">{m.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteMessage(room.number, m.id)}
                  aria-label="Delete message"
                  className="shrink-0 rounded-md p-1 text-ink-faint hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2Icon className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleAdd} className="space-y-2.5 border-t border-slate-200 bg-slate-50/60 p-4">
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              value={caller}
              onChange={(e) => setCaller(e.target.value)}
              placeholder="From / Caller"
              className="col-span-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink focus:border-brand focus:outline-none"
            />
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a message for the guest..."
              className="col-span-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink focus:border-brand focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={!text.trim()}
              className="inline-flex items-center gap-1 rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-600 disabled:opacity-50"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              Add Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Trash2Icon, RotateCcwIcon, XIcon } from 'lucide-react';
import type { StayRoom } from '../../data/reservations';

type CancelBookingModalProps = {
  actionType: 'cancel' | 'cancel-ci';
  confirmNo: string;
  rooms: StayRoom[];
  onClose: () => void;
  onConfirm: (reason: string, selectedRoomNos: string[]) => void;
};

export function CancelBookingModal({
  actionType,
  confirmNo,
  rooms,
  onClose,
  onConfirm
}: CancelBookingModalProps) {
  const [reason, setReason] = useState('');
  const [selectedRooms, setSelectedRooms] = useState<string[]>(() => rooms.map((r) => r.roomNo));

  const toggleRoom = (roomNo: string) => {
    setSelectedRooms((prev) =>
      prev.includes(roomNo) ? prev.filter((r) => r !== roomNo) : [...prev, roomNo]
    );
  };

  const isReverseCi = actionType === 'cancel-ci';
  const canSubmit = reason.trim().length > 0 && selectedRooms.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onConfirm(reason.trim(), selectedRooms);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isReverseCi ? 'Cancel Check-In' : 'Cancel Reservation'}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-slate-200 bg-rose-50/70 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
              {isReverseCi ? <RotateCcwIcon className="h-4 w-4" /> : <Trash2Icon className="h-4 w-4" />}
            </span>
            <div>
              <h2 className="text-sm font-bold text-ink">
                {isReverseCi ? 'Cancel Check-In' : 'Cancel Reservation'}
              </h2>
              <p className="text-xs text-ink-muted">Confirm #{confirmNo}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-rose-100/70 hover:text-ink"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {rooms.length > 1 && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">Select Rooms</span>
                <button
                  type="button"
                  onClick={() => setSelectedRooms(rooms.map((r) => r.roomNo))}
                  className="text-[11px] font-semibold text-brand hover:underline"
                >
                  Select All
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {rooms.map((r) => {
                  const active = selectedRooms.includes(r.roomNo);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => toggleRoom(r.roomNo)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-rose-300 bg-rose-50 text-rose-700'
                          : 'border-slate-200 bg-white text-ink-muted hover:bg-slate-50'
                      }`}
                    >
                      Room {r.roomNo}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="cancel-reason-input" className="mb-1 block text-xs font-semibold text-ink">
              Cancel Reason <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="cancel-reason-input"
              rows={3}
              autoFocus
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Required: enter reason for cancellation..."
              className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
            />
          </div>

          <footer className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              Keep Booking
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isReverseCi ? 'Confirm Cancel C/I' : 'Confirm Cancel'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { BanIcon, CircleXIcon, WrenchIcon, XIcon } from 'lucide-react';
import { ROOM_MAP_HOTEL_DATE_ISO, type MapRoom } from '../../data/roomMap';
import { findRoomConflict, isoToMapDate } from '../../services/roomMapStore';

type RoomBlockModalProps = {
  room: MapRoom;
  mode: 'create' | 'view';
  initialBlockType?: 'Out of Order' | 'Out of Inventory';
  roomsList: MapRoom[];
  onClose: () => void;
  onBlock: (roomNumber: string, status: 'Out of Order' | 'Out of Inventory', fromDate: string, toDate: string, reason: string) => void;
  onUnblock: (roomNumber: string) => void;
};

export function RoomBlockModal({
  room,
  mode,
  initialBlockType = 'Out of Order',
  roomsList,
  onClose,
  onBlock,
  onUnblock
}: RoomBlockModalProps) {
  const [blockType, setBlockType] = useState<'Out of Order' | 'Out of Inventory'>(
    room.status === 'Out of Inventory' ? 'Out of Inventory' : initialBlockType
  );
  const [fromDate, setFromDate] = useState(ROOM_MAP_HOTEL_DATE_ISO);
  const [toDate, setToDate] = useState(ROOM_MAP_HOTEL_DATE_ISO);
  const [reason, setReason] = useState(room.blockReason ?? '');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (toDate < fromDate) {
      setError('To Date must be greater than or equal to From Date.');
      return;
    }
    if (!reason.trim()) {
      setError('Please enter a reason / note.');
      return;
    }

    const conflict = findRoomConflict(roomsList, room.number, fromDate, toDate);
    if (conflict && conflict.status !== 'Vacant') {
      setError(`YOU CAN NOT CHANGE THIS ROOM TO ${blockType.toUpperCase()}: Room is ${conflict.status}.`);
      return;
    }

    onBlock(room.number, blockType, isoToMapDate(fromDate), isoToMapDate(toDate), reason.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'view' ? `Maintenance Room ${room.number}` : `Block Room ${room.number}`}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
              {blockType === 'Out of Inventory' ? <WrenchIcon className="h-4 w-4" /> : <BanIcon className="h-4 w-4" />}
            </span>
            <div>
              <h2 className="text-sm font-bold text-ink">
                {mode === 'view' ? `Room Maintenance · ${room.number}` : `Set OOO / OOI · Room ${room.number}`}
              </h2>
              <p className="text-xs text-ink-muted">{room.roomType.name} ({room.roomType.code})</p>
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

        {mode === 'view' ? (
          <div className="space-y-4 p-5">
            <dl className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-1 text-xs">
              <div className="flex justify-between py-2">
                <dt className="font-medium text-ink-muted">Status</dt>
                <dd className="font-semibold text-rose-600">{room.status}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-medium text-ink-muted">HK Status</dt>
                <dd className="font-semibold text-ink">{room.hkState}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-medium text-ink-muted">Start Date</dt>
                <dd className="tabular-nums text-ink">{room.blockFrom ?? isoToMapDate(ROOM_MAP_HOTEL_DATE_ISO)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-medium text-ink-muted">End Date</dt>
                <dd className="tabular-nums text-ink">{room.blockTo ?? isoToMapDate(ROOM_MAP_HOTEL_DATE_ISO)}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="font-medium text-ink-muted">Note / Reason</dt>
                <dd className="text-right font-medium text-ink">{room.blockReason || 'Maintenance'}</dd>
              </div>
            </dl>

            <footer className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onUnblock(room.number)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                <CircleXIcon className="h-3.5 w-3.5" />
                Cancel OOO/OOI
              </button>
            </footer>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Block Type</label>
              <select
                value={blockType}
                onChange={(e) => setBlockType(e.target.value as 'Out of Order' | 'Out of Inventory')}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              >
                <option value="Out of Order">Out of Order (OOO)</option>
                <option value="Out of Inventory">Out of Inventory (OOI)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">From Date</label>
                <input
                  type="date"
                  min={ROOM_MAP_HOTEL_DATE_ISO}
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">To Date</label>
                <input
                  type="date"
                  min={fromDate}
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Reason / Note <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g., A/C repair, deep cleaning, plumbing..."
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <footer className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm Block
              </button>
            </footer>
          </form>
        )}
      </div>
    </div>
  );
}

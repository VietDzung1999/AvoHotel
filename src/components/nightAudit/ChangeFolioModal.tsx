import React, { useState } from 'react';
import { XIcon, ArrowLeftRightIcon, SlidersHorizontalIcon, CheckIcon } from 'lucide-react';
import type { FolioTicket } from '../../data/nightAudit';

export type ChangeFolioPayload =
  | {
      type: 'transfer';
      targetFolioNum: string;
      amount: number;
      reason: string;
    }
  | {
      type: 'adjust';
      newFolioNum: string;
      adjustmentAmount: number;
      reason: string;
    };

type Props = {
  ticket: FolioTicket;
  availableFolios: FolioTicket[];
  onClose: () => void;
  onConfirm: (payload: ChangeFolioPayload) => void;
};

const vnd = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)} VND`;

export function ChangeFolioModal({ ticket, availableFolios, onClose, onConfirm }: Props) {
  const [tab, setTab] = useState<'transfer' | 'adjust'>('transfer');

  // Transfer state
  const otherFolios = availableFolios.filter((f) => f.folioNum !== ticket.folioNum);
  const [targetFolioNum, setTargetFolioNum] = useState<string>(otherFolios[0]?.folioNum ?? '');
  const [transferAmount, setTransferAmount] = useState<string>(
    ticket.folioBalance > 0 ? String(ticket.folioBalance) : ''
  );

  // Adjust / Rename state
  const [newFolioNum, setNewFolioNum] = useState<string>(ticket.folioNum);
  const [adjustType, setAdjustType] = useState<'charge' | 'credit'>('credit');
  const [adjustAmount, setAdjustAmount] = useState<string>('');

  const [reason, setReason] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (tab === 'transfer') {
      const amt = Number(transferAmount);
      if (!targetFolioNum.trim()) {
        setError('Vui lòng chọn hoặc nhập Folio đích.');
        return;
      }
      if (!amt || amt <= 0) {
        setError('Số tiền chuyển phải lớn hơn 0.');
        return;
      }
      onConfirm({
        type: 'transfer',
        targetFolioNum: targetFolioNum.trim(),
        amount: amt,
        reason: reason.trim() || 'Folio transfer',
      });
    } else {
      const amt = Number(adjustAmount) || 0;
      if (!newFolioNum.trim()) {
        setError('Mã Folio không được để trống.');
        return;
      }
      const signedAmount = adjustType === 'charge' ? amt : -amt;
      if (newFolioNum.trim() === ticket.folioNum && signedAmount === 0) {
        setError('Vui lòng nhập số tiền điều chỉnh hoặc đổi mã Folio.');
        return;
      }
      onConfirm({
        type: 'adjust',
        newFolioNum: newFolioNum.trim(),
        adjustmentAmount: signedAmount,
        reason: reason.trim() || 'Folio adjustment',
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      onMouseDown={onClose}
    >
      <div
        className="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="change-folio-title"
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand">
              <ArrowLeftRightIcon className="h-4 w-4" />
            </span>
            <div>
              <h3 id="change-folio-title" className="text-sm font-bold text-ink">
                Change Folio
              </h3>
              <p className="text-xs text-ink-muted">
                {ticket.folioNum} &bull; {ticket.guestName} {ticket.roomCode ? `(Room ${ticket.roomCode})` : ''}
              </p>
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

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-white px-5 pt-2 gap-4">
          <button
            type="button"
            onClick={() => {
              setTab('transfer');
              setError(null);
            }}
            className={`flex items-center gap-1.5 border-b-2 pb-2.5 text-xs font-semibold transition-colors ${
              tab === 'transfer'
                ? 'border-brand text-brand'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            <ArrowLeftRightIcon className="h-3.5 w-3.5" />
            Transfer Balance
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('adjust');
              setError(null);
            }}
            className={`flex items-center gap-1.5 border-b-2 pb-2.5 text-xs font-semibold transition-colors ${
              tab === 'adjust'
                ? 'border-brand text-brand'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            <SlidersHorizontalIcon className="h-3.5 w-3.5" />
            Adjust / Rename Folio
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Current Balance Banner */}
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 border border-slate-200/80">
            <span className="text-xs font-medium text-ink-muted">Current Folio Balance</span>
            <span
              className={`text-sm font-bold tabular-nums ${
                ticket.folioBalance > 0 ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              {vnd(ticket.folioBalance)}
            </span>
          </div>

          {error && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          {tab === 'transfer' ? (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Target Folio</label>
                {otherFolios.length > 0 ? (
                  <select
                    value={targetFolioNum}
                    onChange={(e) => setTargetFolioNum(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    {otherFolios.map((f) => (
                      <option key={f.folioNum} value={f.folioNum}>
                        {f.folioNum} - {f.guestName} {f.roomCode ? `(Room ${f.roomCode})` : ''}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={targetFolioNum}
                    onChange={(e) => setTargetFolioNum(e.target.value)}
                    placeholder="Enter target folio number..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  />
                )}
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-ink">Amount to Transfer (VND)</label>
                  {ticket.folioBalance > 0 && (
                    <button
                      type="button"
                      onClick={() => setTransferAmount(String(ticket.folioBalance))}
                      className="text-[11px] font-semibold text-brand hover:underline"
                    >
                      Use full balance
                    </button>
                  )}
                </div>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink tabular-nums focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Folio Number</label>
                <input
                  type="text"
                  value={newFolioNum}
                  onChange={(e) => setNewFolioNum(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Adjustment Type</label>
                  <select
                    value={adjustType}
                    onChange={(e) => setAdjustType(e.target.value as 'charge' | 'credit')}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    <option value="credit">Credit / Rebate (-)</option>
                    <option value="charge">Extra Charge (+)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Amount (VND)</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={adjustAmount}
                    onChange={(e) => setAdjustAmount(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink tabular-nums focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-ink">Reason / Note</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Optional note for audit trail..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <footer className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-600 shadow-sm"
            >
              <CheckIcon className="h-3.5 w-3.5" />
              Confirm Change
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}

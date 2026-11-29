import React from 'react';
import { toast } from 'sonner';
import { PrinterIcon, SendIcon, UserRoundIcon } from 'lucide-react';
import { ModalShell } from './ModalShell';
import { formatVnd, type BookingDetail } from '../../data/reservations';

type GuestInformationModalProps = {
  detail: BookingDetail;
  onClose: () => void;
};

function Row({ label, value }: {label: string;value: React.ReactNode;}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 py-1.5 last:border-0">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">{label}</span>
      <span className="text-right text-xs font-medium text-ink">{value}</span>
    </div>);

}

/** Online guest information sheet — same document family as the registration card, without a signature block. */
export function GuestInformationModal({ detail, onClose }: GuestInformationModalProps) {
  return (
    <ModalShell
      label="Guest confirmation"
      title={`Room ${detail.roomNo} · Confirm ${detail.confirm}`}
      subtitle={`${detail.identification.length} guest${detail.identification.length === 1 ? '' : 's'} on this booking`}
      badge={
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
          <UserRoundIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
      }
      onClose={onClose}
      footer={
      <>
          <button
          type="button"
          onClick={() => toast.success('Guest information sent to the guest')}
          className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:bg-slate-50">
          
            <SendIcon className="h-4 w-4 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />
            Send
          </button>
          <button
          type="button"
          onClick={() => toast.success('Guest information sent to printer')}
          className="flex h-9 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600">
          
            <PrinterIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            Print
          </button>
        </>
      }>
      
      <div className="p-5">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <header className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-[11px] font-bold text-brand ring-1 ring-brand-100">
                AVO
              </span>
              <div>
                <p className="text-sm font-bold tracking-tight text-ink">AVO Hotel &amp; Residences</p>
                <p className="text-[11px] text-ink-muted">Guest confirmation sheet</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Booking</p>
              <p className="text-xs font-semibold tabular-nums text-ink">
                {detail.confirm} · Folio {detail.reference}
              </p>
            </div>
          </header>

          <section className="mt-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Stay</h3>
            <div className="mt-1.5 grid gap-x-8 sm:grid-cols-2">
              <div>
                <Row label="Booker" value={detail.booker.name} />
                <Row label="Company" value={detail.booker.company} />
                <Row label="Status" value={detail.status} />
              </div>
              <div>
                <Row label="Rooms / Guests" value={`${detail.totals.rooms} / ${detail.totals.guests}`} />
                <Row label="Total" value={formatVnd(detail.totals.total)} />
                <Row label="Folio balance" value={formatVnd(detail.totals.folioBalance)} />
              </div>
            </div>
          </section>

          <section className="mt-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Rooms</h3>
            <ul className="mt-1.5 divide-y divide-slate-100">
              {detail.rooms.map((room) =>
              <li key={room.id} className="flex items-baseline justify-between gap-3 py-2">
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-ink">
                      {room.roomNo} · {room.typeName}
                    </span>
                    <span className="block text-[11px] tabular-nums text-ink-muted">
                      {room.arrival} → {room.departure} · {room.nights} night{room.nights > 1 ? 's' : ''} ·{' '}
                      {room.rateCode}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-ink">
                    {formatVnd(room.roomCharge + room.services.reduce((total, item) => total + item.amount, 0))}
                  </span>
                </li>
              )}
            </ul>
          </section>

          <section className="mt-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Guests</h3>
            <ul className="mt-1.5 grid gap-2 sm:grid-cols-2">
              {detail.identification.map((guest) =>
              <li key={guest.id} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="text-xs font-bold text-ink">{guest.displayName}</p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    {guest.guestType} · {guest.gender} · {guest.dob}
                  </p>
                  <p className="text-[11px] tabular-nums text-ink-muted">
                    {guest.idType} {guest.idNumber} · exp. {guest.idExpiry} · {guest.nationality}
                  </p>
                  <p className="truncate text-[11px] text-ink-muted">{guest.email}</p>
                  <p className="text-[11px] tabular-nums text-ink-muted">{guest.phone}</p>
                </li>
              )}
            </ul>
          </section>
        </article>
      </div>
    </ModalShell>);

}
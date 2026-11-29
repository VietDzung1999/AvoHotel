import React from 'react';
import { toast } from 'sonner';
import { PrinterIcon, SendIcon, SignatureIcon } from 'lucide-react';
import { ModalShell } from './ModalShell';
import { formatVnd, type BookingDetail } from '../../data/reservations';

type RegistrationCardModalProps = {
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

/** Printable registration card handed to the guest at the desk. */
export function RegistrationCardModal({ detail, onClose }: RegistrationCardModalProps) {
  const firstRoom = detail.rooms[0];
  const primaryGuest = detail.identification[0];

  return (
    <ModalShell
      label="Registration card"
      title={`Room ${detail.roomNo} · Confirm ${detail.confirm}`}
      subtitle={detail.registrationCard.signed ? 'Signed by guest' : 'Awaiting guest signature'}
      onClose={onClose}
      footer={
      <>
          <button
          type="button"
          onClick={() => toast.success('Registration card sent to the guest')}
          className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-ink transition-colors duration-150 ease-out hover:bg-slate-50">
          
            <SendIcon className="h-4 w-4 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />
            Send
          </button>
          <button
          type="button"
          onClick={() => toast.success('Registration card sent to printer')}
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
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand ring-1 ring-brand-100">
                AV
              </span>
              <div>
                <p className="text-sm font-bold tracking-tight text-ink">AVO Hotel &amp; Residences</p>
                <p className="text-[11px] text-ink-muted">128 Nguyen Hue, District 1, Ho Chi Minh City</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Guest Registration Card
              </p>
              <p className="text-xs font-semibold tabular-nums text-ink">
                Folio {detail.reference} · {firstRoom.rateCode}
              </p>
            </div>
          </header>

          <div className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
            <div>
              <Row label="Guest" value={primaryGuest.displayName} />
              <Row label="Nationality" value={primaryGuest.nationality} />
              <Row label={`${primaryGuest.idType} number`} value={primaryGuest.idNumber} />
              <Row label="Date of birth" value={primaryGuest.dob} />
              <Row label="Email" value={primaryGuest.email} />
              <Row label="Phone" value={primaryGuest.phone} />
            </div>
            <div>
              <Row label="Room" value={`${firstRoom.roomNo} · ${firstRoom.typeName}`} />
              <Row label="Arrival" value={firstRoom.arrival} />
              <Row label="Departure" value={firstRoom.departure} />
              <Row label="Nights / Pax" value={`${firstRoom.nights} / ${firstRoom.adults + firstRoom.children}`} />
              <Row label="Company" value={detail.booker.company} />
              <Row label="Balance" value={formatVnd(detail.totals.folioBalance)} />
            </div>
          </div>

          <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-ink-muted">
            I agree to settle my account upon presentation of the statement and accept the hotel&rsquo;s terms
            regarding valuables, room damage and the posted rates. Check-out time is 12:00 noon.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Guest signature</p>
              <div className="mt-1.5 flex h-24 items-center justify-center rounded-lg border border-slate-300 bg-white">
                {detail.registrationCard.signed && detail.registrationCard.signatureUrl ?
                <img
                  src={detail.registrationCard.signatureUrl}
                  alt={`Signature of ${detail.registrationCard.signedBy}`}
                  className="h-20 w-full object-contain" /> :


                <span className="flex items-center gap-1.5 text-[11px] text-ink-faint">
                    <SignatureIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    Not signed yet
                  </span>
                }
              </div>
              <p className="mt-1 text-[11px] tabular-nums text-ink-muted">
                {detail.registrationCard.signedAt ?? '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Received by</p>
              <div className="mt-1.5 flex h-24 items-end rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2">
                <span className="text-xs font-medium text-ink">SML · Front Office</span>
              </div>
              <p className="mt-1 text-[11px] text-ink-muted">Main lobby reception</p>
            </div>
          </div>
        </article>
      </div>
    </ModalShell>);

}
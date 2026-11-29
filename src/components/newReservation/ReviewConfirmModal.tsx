import React, { useState } from 'react';
import { ArrowLeftIcon, CheckIcon, Loader2Icon } from 'lucide-react';
import { DialogShell } from './DialogShell';
import { CodeBadge, primaryButton, secondaryButton } from './formPrimitives';
import { roomTypes, stayFlagOptions, statusOptions } from '../../data/newReservation';
import type {
  BookerInfo,
  BookingRoom,
  BookingService,
  PaymentSettings,
  StayFlags } from
'../../types/newReservation';
import {
  formatStayDate,
  formatVnd,
  pluralize,
  serviceLineTotal,
  serviceNights,
  type BookingTotals } from
'../../utils/booking';

type ReviewConfirmModalProps = {
  folio: string;
  booker: BookerInfo;
  payment: PaymentSettings;
  arrival: string;
  departure: string;
  nights: number;
  flags: StayFlags;
  rooms: BookingRoom[];
  services: BookingService[];
  totals: BookingTotals;
  onBack: () => void;
  onConfirm: () => Promise<void>;
};

export function ReviewConfirmModal({
  folio,
  booker,
  payment,
  arrival,
  departure,
  nights,
  flags,
  rooms,
  services,
  totals,
  onBack,
  onConfirm
}: ReviewConfirmModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const adults = rooms.reduce((sum, room) => sum + room.adults, 0);
  const children = rooms.reduce((sum, room) => sum + room.children, 0);
  const status = statusOptions.find((option) => option.value === booker.status);
  const activeFlags = stayFlagOptions.filter((option) => flags[option.key]);

  const kpis = [
  { label: 'Folio', value: `#${folio}` },
  { label: 'Nights', value: nights },
  { label: 'Rooms', value: rooms.length },
  { label: 'Guests', value: adults + children }];


  const handleConfirm = async () => {
    setSubmitting(true);
    await onConfirm();
  };

  return (
    <DialogShell
      title="Review & confirm booking"
      subtitle={`${booker.name || 'Unnamed booker'} · ${formatStayDate(arrival, 'd MMM')} – ${formatStayDate(departure, 'd MMM yyyy')}`}
      width="max-w-4xl"
      onClose={submitting ? () => undefined : onBack}
      footer={
      <>
          <button type="button" onClick={onBack} disabled={submitting} className={secondaryButton}>
            <ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Edit
          </button>
          <button type="button" onClick={handleConfirm} disabled={submitting} className={`${primaryButton} min-w-[200px]`}>
            {submitting ?
          <>
                <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                Creating booking…
              </> :

          <>
                <CheckIcon className="h-4 w-4" aria-hidden="true" />
                Confirm & Create Booking
              </>
          }
          </button>
        </>
      }>
      
      <div className="space-y-4 px-5 py-4">
        <dl className="grid grid-cols-2 divide-slate-200 overflow-hidden rounded-lg border border-slate-200 sm:grid-cols-4 sm:divide-x">
          {kpis.map((kpi) =>
          <div key={kpi.label} className="border-slate-200 px-4 py-2.5 [&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-b-0">
              <dt className="text-[11px] font-medium text-ink-muted">{kpi.label}</dt>
              <dd className="mt-0.5 text-lg font-semibold tabular-nums text-ink">{kpi.value}</dd>
            </div>
          )}
        </dl>

        <div className="grid gap-4 md:grid-cols-2">
          <SummaryBlock title="Guest & booker">
            <Row label="Name" value={booker.name} />
            <Row label="Company" value={booker.company} />
            <Row label="Phone" value={booker.phone} />
            <Row label="Email" value={booker.email} />
            <Row label="Address" value={booker.address} />
          </SummaryBlock>
          <SummaryBlock title="Stay & payment">
            <Row
              label="Status"
              value={
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${status?.badge}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${status?.dot}`} aria-hidden="true" />
                  {booker.status}
                </span>
              } />
            
            <Row label="Check-in" value={formatStayDate(arrival)} />
            <Row label="Check-out" value={formatStayDate(departure)} />
            <Row label="Pax" value={`${pluralize(adults, 'adult')} · ${children} ${children === 1 ? 'child' : 'children'}`} />
            <Row label="Payment" value={`${payment.method} · ${payment.currency}`} />
            {activeFlags.length > 0 && <Row label="Flags" value={activeFlags.map((flag) => flag.label).join(', ')} />}
            <Row label="Notes" value={booker.notes} />
          </SummaryBlock>
        </div>

        <section aria-label="Itemized breakdown" className="overflow-hidden rounded-lg border border-slate-200">
          <div className="scroll-thin overflow-x-auto">
            <table className="w-full min-w-[600px] text-[13px]">
              <thead className="bg-slate-50 text-[11px] font-medium text-ink-muted">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left font-medium">Item</th>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Details</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Qty</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Rate</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Nights</th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <GroupRow label="Rooms" />
                {rooms.map((room) =>
                <tr key={room.id}>
                    <td className="px-4 py-2">
                      <span className="flex items-center gap-2">
                        <CodeBadge code={room.typeCode} />
                        <span className="font-medium text-ink">
                          {roomTypes.find((type) => type.code === room.typeCode)?.name}
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-2 text-ink-muted">
                      {room.roomNumber ? `Room ${room.roomNumber}` : 'Unassigned'} · {room.override ? 'Manual' : room.rateCode} ·{' '}
                      {room.adults}A{room.children ? ` ${room.children}C` : ''}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">1</td>
                    <td className="px-3 py-2 text-right tabular-nums">{room.rate.toLocaleString('en-US')}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{nights}</td>
                    <td className="px-4 py-2 text-right font-medium tabular-nums text-ink">{formatVnd(room.rate * nights)}</td>
                  </tr>
                )}
                {services.length > 0 && <GroupRow label="Special services" />}
                {services.map((service) =>
                <tr key={service.id}>
                    <td className="px-4 py-2">
                      <span className="flex items-center gap-2">
                        <CodeBadge code={service.code} />
                        <span className="font-medium text-ink">{service.name}</span>
                      </span>
                    </td>
                    <td className="px-3 py-2 text-ink-muted">
                      {service.frequency === 'nightly' ? 'Nightly from' : 'Once on'} {formatStayDate(service.startDate, 'd MMM')}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">{service.quantity}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{service.price.toLocaleString('en-US')}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{serviceNights(service, arrival, nights)}</td>
                    <td className="px-4 py-2 text-right font-medium tabular-nums text-ink">
                      {formatVnd(serviceLineTotal(service, arrival, nights))}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-label="Price summary" className="ml-auto w-full rounded-lg border border-slate-200 bg-slate-50 p-4 sm:w-96">
          <dl className="space-y-1.5 text-[13px]">
            <PriceLine label="Room total" value={formatVnd(totals.roomGross)} />
            {totals.waived &&
            <PriceLine
              label={flags.complimentary ? 'Complimentary' : 'House use'}
              value={`− ${formatVnd(totals.roomGross)}`}
              tone="text-emerald-700" />

            }
            <PriceLine label="Special services" value={formatVnd(totals.services)} />
            {totals.discount > 0 &&
            <PriceLine
              label={`Discount${payment.discountType === 'percent' ? ` (${payment.discount}%)` : ''}`}
              value={`− ${formatVnd(totals.discount)}`}
              tone="text-emerald-700" />

            }
            <PriceLine label="Tax & service charge (incl.)" value={formatVnd(totals.taxIncluded)} muted />
          </dl>
          <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-3">
            <span className="text-[13px] font-semibold text-ink">Grand total</span>
            <span className="text-2xl font-bold tabular-nums tracking-tight text-ink">
              {Math.round(totals.grand).toLocaleString('en-US')} <span className="text-sm font-semibold">VND</span>
            </span>
          </div>
        </section>
      </div>
    </DialogShell>);

}

function SummaryBlock({ title, children }: {title: string;children: React.ReactNode;}) {
  return (
    <section className="rounded-lg border border-slate-200">
      <h3 className="border-b border-slate-100 px-4 py-2 text-[12px] font-semibold text-ink">{title}</h3>
      <dl className="divide-y divide-slate-100 px-4">{children}</dl>
    </section>);

}

function Row({ label, value }: {label: string;value: React.ReactNode;}) {
  return (
    <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-3 py-1.5 text-[13px]">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="min-w-0 break-words text-ink">{value || <span className="text-ink-faint">—</span>}</dd>
    </div>);

}

function GroupRow({ label }: {label: string;}) {
  return (
    <tr className="bg-white">
      <th colSpan={6} scope="colgroup" className="px-4 pb-1 pt-2.5 text-left text-[11px] font-semibold text-ink-muted">
        {label}
      </th>
    </tr>);

}

function PriceLine({ label, value, tone = 'text-ink', muted }: {label: string;value: string;tone?: string;muted?: boolean;}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={muted ? 'text-ink-faint' : 'text-ink-muted'}>{label}</dt>
      <dd className={`tabular-nums ${muted ? 'text-ink-faint' : tone}`}>{value}</dd>
    </div>);

}
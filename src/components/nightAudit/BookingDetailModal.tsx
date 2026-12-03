import React, { useState } from 'react';
import {
  XIcon,
  ChevronDownIcon,
  UserIcon,
  CreditCardIcon,
  BarChart3Icon,
  BedDoubleIcon,
  UsersIcon,
  ArrowLeftRightIcon,
  LogOutIcon,
  LogInIcon,
  UserXIcon,
  BanIcon,
  CalendarPlusIcon,
  WalletIcon,
  AlertTriangleIcon,
} from 'lucide-react';
import type { FolioTicket } from '../../data/nightAudit';

export type BookingAction = 'checkout' | 'checkin' | 'noshow' | 'cancel' | 'extend' | 'settle' | 'change-folio';

type Props = {
  ticket: FolioTicket;
  mode: 'checkout' | 'checkin';
  onClose: () => void;
  onAction: (action: BookingAction, ticket: FolioTicket, payload?: { departureDate?: string }) => void;
};

const vnd = (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)} VND`;
const vnDate = (d: string) => new Date(d).toLocaleDateString('vi-VN');
const nights = (a: string, d: string) => Math.max(1, Math.round((+new Date(d) - +new Date(a)) / 86400000));

export function BookingDetailModal({ ticket: t, mode, onClose, onAction }: Props) {
  const [open, setOpen] = useState<Record<string, boolean>>({ booker: true, payment: true });
  const [extendOpen, setExtendOpen] = useState(false);
  const [newDeparture, setNewDeparture] = useState(() => {
    const d = new Date(t.departureDate);
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });

  const toggle = (k: string) => setOpen((p) => ({ ...p, [k]: !p[k] }));
  const hasBalance = t.folioBalance !== 0;
  const n = nights(t.arrivalDate, t.departureDate);
  const guests = t.guests ?? [{ name: t.guestName, type: 'B' as const, nationality: 'VN' }];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={onClose}>
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-brand-50 to-white px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-ink">Booking Details</h2>
              <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700">{t.folioNum}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  mode === 'checkout' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'
                }`}
              >
                {mode === 'checkout' ? 'Due Out' : 'Due In'}
              </span>
            </div>
            <p className="mt-1 break-words text-sm text-ink-muted">
              {t.guestName} · Room <b className="text-ink">{t.roomCode || 'Unassigned'}</b> · {t.roomTypeCode} ·{' '}
              {vnDate(t.arrivalDate)} → {vnDate(t.departureDate)} ({n} night{n > 1 ? 's' : ''})
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <XIcon className="h-5 w-5" />
          </button>
        </header>

        {/* Balance banner */}
        <div
          className={`flex items-center justify-between gap-3 px-6 py-3 text-sm ${
            hasBalance ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
          }`}
        >
          <span className="flex items-center gap-2">
            {hasBalance ? <AlertTriangleIcon className="h-4 w-4" /> : <WalletIcon className="h-4 w-4" />}
            {hasBalance
              ? mode === 'checkout'
                ? 'Outstanding balance must be settled before check-out.'
                : 'This booking has a deposit / balance on folio.'
              : 'Folio balance is clear.'}
          </span>
          <span className="text-base font-bold tabular-nums">{vnd(t.folioBalance)}</span>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 space-y-2 overflow-auto bg-slate-50 p-4">
          <Section id="booker" icon={UserIcon} title="Booker Information" open={open.booker} onToggle={toggle}>
            <Grid>
              <Item label="Booker">{t.bookerName ?? t.guestName}</Item>
              <Item label="Status">
                <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs font-semibold text-green-700">
                  {t.status ?? 'Definite'}
                </span>
              </Item>
              <Item label="Company">{t.companyName || '-'}</Item>
              <Item label="Phone">{t.phone ?? '-'}</Item>
              <Item label="Email">{t.email ?? '-'}</Item>
              <Item label="Address" full>
                {t.address ?? '-'}
              </Item>
            </Grid>
          </Section>

          <Section id="payment" icon={CreditCardIcon} title="Payment Information" open={open.payment} onToggle={toggle}>
            <Grid>
              <Item label="Payment method">{t.paymentMethod ?? 'Cash'}</Item>
              <Item label="Deposit">{vnd(t.deposit ?? 0)}</Item>
              <Item label="Total charges">{vnd((t.deposit ?? 0) + t.folioBalance)}</Item>
              <Item label="Balance">
                <span className={hasBalance ? 'font-bold text-red-600' : 'font-bold text-green-600'}>{vnd(t.folioBalance)}</span>
              </Item>
            </Grid>
          </Section>

          <Section id="statistic" icon={BarChart3Icon} title="Statistic" open={open.statistic} onToggle={toggle}>
            <Grid>
              <Item label="Market">{t.market ?? 'FIT'}</Item>
              <Item label="Source">{t.source ?? (t.companyName || 'Walk-in')}</Item>
              <Item label="Segment">{t.segment ?? 'Leisure'}</Item>
              <Item label="Nationality">{guests[0]?.nationality ?? '-'}</Item>
            </Grid>
          </Section>

          <Section id="room" icon={BedDoubleIcon} title="Room Information" open={open.room} onToggle={toggle}>
            <Grid>
              <Item label="Room">{t.roomCode || 'Unassigned'}</Item>
              <Item label="Room type">{t.roomTypeCode}</Item>
              <Item label="Rate code">{t.rateCode ?? 'BAR'}</Item>
              <Item label="Rate">{vnd(t.roomRate)}</Item>
              <Item label="Arrival">{vnDate(t.arrivalDate)}</Item>
              <Item label="Departure">{vnDate(t.departureDate)}</Item>
              <Item label="Nights">{n}</Item>
              <Item label="Guests">{t.numGuest}</Item>
              {t.notice && (
                <Item label="Notice" full>
                  <span className="text-amber-700">{t.notice}</span>
                </Item>
              )}
            </Grid>
          </Section>

          <Section id="guests" icon={UsersIcon} title={`Guests (${guests.length})`} open={open.guests} onToggle={toggle}>
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-ink-faint">
                <tr>
                  <th className="py-1.5">Name</th>
                  <th className="py-1.5">Type</th>
                  <th className="py-1.5">Nationality</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {guests.map((g, i) => (
                  <tr key={i}>
                    <td className="break-words py-1.5 font-medium text-ink">{g.name}</td>
                    <td className="py-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
                          g.type === 'B' ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {g.type === 'B' ? 'Booker' : 'Guest'}
                      </span>
                    </td>
                    <td className="py-1.5">{g.nationality}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          {extendOpen && (
            <div className="flex flex-wrap items-end gap-3 rounded-xl border border-brand-200 bg-white p-4">
              <label className="text-sm">
                <span className="mb-1 block text-xs font-medium text-ink-muted">New departure date</span>
                <input
                  type="date"
                  min={t.departureDate.slice(0, 10)}
                  value={newDeparture}
                  onChange={(e) => setNewDeparture(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </label>
              <Btn variant="primary" onClick={() => onAction('extend', t, { departureDate: newDeparture })}>
                Confirm Extend
              </Btn>
              <Btn onClick={() => setExtendOpen(false)}>Cancel</Btn>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-3">
          <Btn icon={ArrowLeftRightIcon} onClick={() => onAction('change-folio', t)}>
            Change Folio
          </Btn>

          {mode === 'checkout' ? (
            <div className="flex flex-wrap gap-2">
              <Btn icon={CalendarPlusIcon} onClick={() => setExtendOpen((v) => !v)}>
                Extend Stay
              </Btn>
              {hasBalance && (
                <Btn icon={WalletIcon} variant="warning" onClick={() => onAction('settle', t)}>
                  Settle Balance
                </Btn>
              )}
              <Btn
                icon={LogOutIcon}
                variant="primary"
                disabled={hasBalance}
                title={hasBalance ? 'Balance must be 0 to check out' : undefined}
                onClick={() => onAction('checkout', t)}
              >
                Checkout
              </Btn>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Btn icon={UserXIcon} variant="warning" onClick={() => onAction('noshow', t)}>
                No-Show
              </Btn>
              <Btn icon={BanIcon} variant="danger" onClick={() => onAction('cancel', t)}>
                Cancel
              </Btn>
              <Btn
                icon={LogInIcon}
                variant="primary"
                disabled={!t.roomCode}
                title={!t.roomCode ? 'Assign a room before check-in' : undefined}
                onClick={() => onAction('checkin', t)}
              >
                Check-In
              </Btn>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}

function Section({
  id,
  icon: Icon,
  title,
  open,
  onToggle,
  children,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  open?: boolean;
  onToggle: (id: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button onClick={() => onToggle(id)} className="flex w-full items-center gap-2 px-4 py-2.5 text-left hover:bg-slate-50">
        <Icon className="h-4 w-4 text-brand" />
        <span className="flex-1 text-sm font-semibold text-ink">{title}</span>
        <ChevronDownIcon className={`h-4 w-4 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="border-t border-slate-100 px-4 py-3">{children}</div>}
    </div>
  );
}

const Grid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-4">{children}</div>
);

function Item({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={`min-w-0 ${full ? 'col-span-2 md:col-span-4' : ''}`}>
      <div className="text-[11px] uppercase tracking-wide text-ink-faint">{label}</div>
      <div className="break-words text-sm font-medium text-ink">{children}</div>
    </div>
  );
}

function Btn({
  children,
  icon: Icon,
  variant = 'default',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: React.ComponentType<{ className?: string }>;
  variant?: 'default' | 'primary' | 'danger' | 'warning';
}) {
  const styles = {
    default: 'border border-slate-300 bg-white text-ink hover:bg-slate-50',
    primary: 'bg-brand text-white hover:bg-brand-600',
    danger: 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100',
    warning: 'border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100',
  }[variant];
  return (
    <button
      {...rest}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles}`}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}

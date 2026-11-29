import React from 'react';
import { CakeIcon, CalendarIcon, MailIcon, MapPinIcon, PhoneIcon, StickyNoteIcon } from 'lucide-react';
import { guestDisplayName, guestLocation, isBirthdayToday, isEmptyValue, type GuestRecord } from '../../data/guestProfiles';
import { GuestAvatar } from './GuestAvatar';

type GuestCardProps = {
  guest: GuestRecord;
  selected: boolean;
  onOpen: () => void;
};

function Line({ icon: Icon, value, title, tone }: {icon: typeof PhoneIcon;value: string;title: string;tone?: string;}) {
  const empty = isEmptyValue(value);
  return (
    <div className="flex min-w-0 items-center gap-2" title={title}>
      <Icon className={`h-3.5 w-3.5 shrink-0 ${empty ? 'text-slate-300' : tone ?? 'text-ink-faint'}`} strokeWidth={2} aria-hidden="true" />
      <span className="sr-only">{title}: </span>
      <span className={`truncate text-[12px] ${empty ? 'text-ink-faint' : tone ? `font-semibold ${tone}` : 'text-ink'}`}>{empty ? '—' : value}</span>
    </div>);

}

function Stat({ label, value }: {label: string;value: string;}) {
  const empty = value === '0' || isEmptyValue(value);
  return (
    <div className="min-w-0 px-2.5 py-1.5">
      <dt className="truncate text-[10px] font-semibold uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className={`truncate text-[12.5px] font-bold tabular-nums ${empty ? 'text-ink-faint' : 'text-ink'}`}>{empty ? '—' : value}</dd>
    </div>);

}

/**
 * Grid view card: brand-tinted identity header with a solid brand accent line on the left,
 * contact lines, a 2-up stay record (no revenue — sensitive), notes pinned to the bottom.
 */
export function GuestCard({ guest, selected, onOpen }: GuestCardProps) {
  const birthday = isBirthdayToday(guest);
  const name = guestDisplayName(guest);

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Open profile ${name}`}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen();
        }
      }}
      className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-white transition-[border-color,box-shadow] duration-150 ease-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
      selected ? 'border-brand ring-1 ring-brand' : 'border-slate-200 hover:border-brand-200'}`
      }>
      
      <header className="relative flex items-center gap-2.5 gp-card-head border-b bg-brand-50 py-2.5 pl-3.5 pr-3">
        <span className="absolute bottom-2.5 left-0 top-2.5 w-[3px] rounded-r-full bg-brand" aria-hidden="true" />
        <GuestAvatar guest={guest} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[13.5px] font-bold text-ink group-hover:text-brand-700">{name}</h3>
          <p className="mt-0.5 text-[11px] font-semibold tabular-nums text-brand-700">#{guest.id}</p>
        </div>
        {birthday &&
        <span className="flex shrink-0 items-center justify-center" title="Birthday today">
            <CakeIcon className="h-4 w-4 text-pink-500" aria-label="Birthday today" />
          </span>
        }
      </header>

      <div className="grid gap-y-1.5 px-3 py-2.5">
        <Line icon={PhoneIcon} value={guest.phone} title="Phone" />
        <Line icon={MailIcon} value={guest.email} title="Email" />
        <div className="grid grid-cols-2 gap-x-3">
          <Line icon={CalendarIcon} value={guest.dob} title="D.O.Birth" tone={birthday ? 'text-pink-600' : undefined} />
          <Line icon={MapPinIcon} value={guestLocation(guest)} title="City / Country" />
        </div>
      </div>

      <dl className="mx-3 grid grid-cols-2 divide-x divide-slate-200 rounded-lg bg-slate-50">
        <Stat label="Stays" value={String(guest.totalStays)} />
        <Stat label="Last visit" value={guest.lastVisit} />
      </dl>

      <p className="mx-3 mb-2.5 mt-auto flex min-w-0 items-center gap-2 pt-2.5 text-[11.5px]">
        <StickyNoteIcon className={`h-3.5 w-3.5 shrink-0 ${guest.notes ? 'text-amber-500' : 'text-slate-300'}`} aria-hidden="true" />
        <span className={`truncate ${guest.notes ? 'text-ink-muted' : 'italic text-ink-faint'}`}>{guest.notes || 'No notes'}</span>
      </p>
    </article>);

}
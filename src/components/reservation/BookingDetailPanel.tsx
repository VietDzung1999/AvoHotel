import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TagIcon,
  PhoneOffIcon,
  PhoneIcon,
  Building2Icon,
  StickyNoteIcon,
  BedDoubleIcon,
  MailIcon,
  IdCardIcon,
  GlobeIcon,
  UserRoundIcon,
  CheckIcon,
  PlusIcon,
  ScanFaceIcon,
  SignatureIcon,
  ExternalLinkIcon,
  FileTextIcon,
  CircleCheckIcon,
  ArrowRightIcon,
  MoonIcon,
  UsersIcon,
  BabyIcon,
  LayersIcon,
  UserPlusIcon,
  ConciergeBellIcon,
  ChevronDownIcon,
  ChevronsDownUpIcon,
  ChevronsUpDownIcon,
  CalendarRangeIcon,
  ChevronRightIcon,
  CakeIcon } from
'lucide-react';
import { formatVnd, type BookingDetail, type DetailGuest, type StayRoom } from '../../data/reservations';
import type { GuestProfile } from '../../data/guests';
import { BookingFooterActions, type BookingActionKey } from './BookingFooterActions';
import { ConfidentialChip, ConfidentialNotice } from '../ConfidentialBadge';
import { GuestInformationModal } from './GuestInformationModal';
import { GuestProfileModal } from './GuestProfileModal';
import { PhotoViewerModal } from './PhotoViewerModal';
import { RegistrationCardModal } from './RegistrationCardModal';

type BookingDetailPanelProps = {
  detail: BookingDetail;
  onClose: () => void;
  onAction?: (key: BookingActionKey, selectedRooms: StayRoom[]) => void;
  onUpdateGuest?: (guest: GuestProfile) => void;
  onSaveSignature?: (payload: { signatureUrl: string; signedBy: string; signedAt: string } | null) => void;
};

/** Titled card. The title sits in its own header band so it never collides with the content. */
function Panel({
  title,
  meta,
  children,
  className = ''





}: {title: string;meta?: React.ReactNode;children: React.ReactNode;className?: string;}) {
  return (
    <section className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-3 py-1.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">{title}</h3>
        {meta}
      </div>
      {children}
    </section>);

}

function Flag({ label, value }: {label: string;value: boolean;}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
        value ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white'}`
        }
        aria-hidden="true">
        
        {value && <CheckIcon className="h-2.5 w-2.5" strokeWidth={3} />}
      </span>
      <span className={`text-xs ${value ? 'font-medium text-ink' : 'text-ink-muted'}`}>{label}</span>
      <span className="sr-only">{value ? 'enabled' : 'disabled'}</span>
    </div>);

}

const roomStatusTone: Record<StayRoom['status'], string> = {
  Booked: 'bg-[#8c6635]/10 text-[#8c6635]',
  'In House': 'bg-brand-50 text-brand-700',
  'Due Out': 'bg-[#f472a2]/10 text-[#d6407e]',
  Cancelled: 'bg-slate-100 text-ink-muted'
};

function GuestLine({
  guest,
  birthday = false,
  onOpenProfile




}: {guest: GuestProfile;birthday?: boolean;onOpenProfile: (guest: GuestProfile) => void;}) {
  return (
    <li className="flex items-start gap-2.5 px-3 py-2">
      <button
        type="button"
        onClick={() => onOpenProfile(guest)}
        aria-label={`Open guest profile for ${guest.displayName}`}
        className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-50 text-[11px] font-bold text-brand ring-1 ring-transparent transition-colors duration-150 ease-out hover:ring-brand">
        
        {guest.photos[0] ?
        <img src={guest.photos[0]} alt="" className="h-full w-full object-cover" /> :

        guest.initials
        }
      </button>
      <div className="flex min-w-0 flex-1 flex-col gap-y-0.5 lg:flex-row lg:items-center lg:gap-x-3">
        <p className="flex shrink-0 items-center gap-1.5 lg:max-w-[13rem] lg:border-r lg:border-slate-300 lg:pr-3">
          <UserRoundIcon
            className={`h-3.5 w-3.5 shrink-0 ${guest.gender === 'Female' ? 'text-pink-500' : 'text-sky-600'}`}
            strokeWidth={1.8}
            aria-hidden="true" />
          
          <span className="sr-only">{guest.gender}</span>
          <span className="truncate text-[13px] font-semibold text-ink">{guest.displayName}</span>
          {birthday &&
          <span
            className="inline-flex shrink-0 items-center gap-1 rounded bg-pink-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-pink-700"
            title="Birthday today">
            
              <CakeIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden sm:inline">Birthday today</span>
              <span className="sr-only sm:hidden">Birthday today</span>
            </span>
          }
        </p>
        <p className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-ink-muted lg:flex-nowrap">
          <span className="flex min-w-0 items-center gap-1">
            <MailIcon className="h-3 w-3 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span className="truncate">{guest.email}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 tabular-nums">
            <IdCardIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {guest.idType} {guest.idNumber}
          </span>
          <span className="flex shrink-0 items-center gap-1">
            <GlobeIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {guest.nationality}
          </span>
        </p>
      </div>
      <button
        type="button"
        onClick={() => onOpenProfile(guest)}
        className="mt-1 shrink-0 rounded-lg p-1 text-ink-faint transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-brand"
        aria-label={`Guest profile of ${guest.displayName}`}>
        
        <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </li>);

}

function RoomCard({
  room,
  collapsed,
  birthdayGuestIds = [],
  onOpenProfile





}: {room: StayRoom;collapsed: boolean;birthdayGuestIds?: string[];onOpenProfile: (guest: GuestProfile) => void;}) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const serviceTotal = room.services.reduce((total, service) => total + service.amount, 0);

  return (
    <li className="overflow-hidden rounded-lg border border-slate-400">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-100 bg-brand-50 px-3 py-1.5">
        <p className="flex min-w-0 flex-wrap items-center gap-2">
          <BedDoubleIcon className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
          <span className="text-[13px] font-bold text-ink">
            {room.roomNo} · {room.typeName}
          </span>
          <span className="flex items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted ring-1 ring-slate-200">
            <TagIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {room.rateCode}
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${roomStatusTone[room.status]}`}>
            
            {room.status}
          </span>
        </p>
        <span className="text-right">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Room + services
          </span>
          <span className="block text-sm font-bold tabular-nums text-brand">
            {formatVnd(room.roomCharge + serviceTotal)}
          </span>
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-1.5">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-ink-muted">
          <span className="tabular-nums text-ink">{room.arrival}</span>
          <ArrowRightIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
          <span className="tabular-nums text-ink">{room.departure}</span>
          <span className="text-ink-faint">&middot;</span>
          <span className="flex items-center gap-1">
            <MoonIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {room.nights} night{room.nights > 1 ? 's' : ''}
          </span>
          <span className="flex items-center gap-1">
            <UsersIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {room.adults}
          </span>
          <span className="flex items-center gap-1">
            <BabyIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {room.children}
          </span>
        </p>

        {room.services.length > 0 &&
        <div className="ml-auto">
            <button
            type="button"
            onClick={() => setServicesOpen((open) => !open)}
            aria-expanded={servicesOpen}
            aria-label={`${servicesOpen ? 'Hide' : 'Show'} ${room.services.length} special services for room ${room.roomNo}`}
            className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold tabular-nums transition-colors duration-150 ease-out ${
            servicesOpen ?
            'border-amber-400 bg-amber-400 text-white' :
            'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100'}`
            }>
            
              <ConciergeBellIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              {room.services.length}
              <ChevronDownIcon
              className={`h-3 w-3 transition-transform duration-150 ease-out ${servicesOpen ? 'rotate-180' : ''}`}
              strokeWidth={2}
              aria-hidden="true" />
            
            </button>
          </div>
        }
      </div>

      {room.tags && room.tags.length > 0 &&
      <ul
        aria-label={`Room tags for room ${room.roomNo}`}
        className="flex flex-wrap items-center gap-1 border-t border-slate-100 px-3 py-1.5">
        
          <li className="mr-0.5 flex items-center text-ink-faint" aria-hidden="true">
            <TagIcon className="h-3 w-3" strokeWidth={1.8} />
          </li>
          {room.tags.map((tag) =>
        <li
          key={tag}
          className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-700 ring-1 ring-brand-100">
          
              {tag}
            </li>
        )}
        </ul>
      }

      {servicesOpen && room.services.length > 0 &&
      <div className="border-t border-slate-100 px-4 py-2">
          <ul className="divide-y divide-slate-100">
            {room.services.map((service) =>
          <li key={service.id} className="flex items-center justify-between gap-3 py-2">
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-ink">{service.name}</span>
                  <span className="block text-[11px] tabular-nums text-ink-muted">
                    {service.date} &middot; x{service.qty}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                service.consumed ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-ink-muted'}`
                }>
                
                    {service.consumed ? 'Used' : 'Reserved'}
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-ink">{formatVnd(service.amount)}</span>
                </span>
              </li>
          )}
          </ul>
          <p className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
            <span className="font-semibold text-ink-muted">Services subtotal</span>
            <span className="font-bold tabular-nums text-ink">{formatVnd(serviceTotal)}</span>
          </p>
        </div>
      }

      {collapsed ? null : room.guests.length > 0 ?
      <ul className="divide-y divide-slate-100 border-t border-slate-100 bg-white">
          {room.guests.map((guest) =>
        <GuestLine
          key={`${room.id}-${guest.id}`}
          guest={guest}
          birthday={birthdayGuestIds.includes(guest.id)}
          onOpenProfile={onOpenProfile} />

        )}
        </ul> :

      <p className="flex items-center gap-2 border-t border-dashed border-slate-200 bg-slate-50/60 px-4 py-2.5 text-[11px] text-ink-muted">
          <UserPlusIcon className="h-3.5 w-3.5 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
          No guest assigned to this room yet
        </p>
      }
    </li>);

}

export function BookingDetailPanel({ detail, onClose, onAction, onUpdateGuest, onSaveSignature }: BookingDetailPanelProps) {
  const [profileGuest, setProfileGuest] = useState<GuestProfile | null>(null);
  const [photoGuest, setPhotoGuest] = useState<{guest: DetailGuest;index: number;} | null>(null);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [guestInfoOpen, setGuestInfoOpen] = useState(false);
  /** Guests start expanded; the section header collapses them all at once. */
  const [guestsCollapsed, setGuestsCollapsed] = useState(false);
  const [mobileTab, setMobileTab] = useState<'info' | 'stay'>('info');

  return (
    <div className="fixed inset-x-0 bottom-0 top-[104px] z-40 flex justify-end xl:top-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-ink/30"
        onClick={onClose}
        aria-hidden="true" />
      
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={`Booking detail ${detail.confirm}`}
        className="relative flex h-full w-full flex-col bg-slate-50 shadow-2xl md:w-[85%] lg:w-2/3 xl:w-1/2">
        
        <header className="flex shrink-0 items-center gap-2.5 border-b border-brand-100 bg-brand-50 px-3 py-2 sm:px-4">
          <span className="flex shrink-0 items-baseline gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-700">Room</span>
            <span className="text-xl font-bold leading-none tabular-nums text-ink sm:text-2xl">{detail.roomNo}</span>
          </span>
          <span className="h-7 w-px shrink-0 bg-brand-200" aria-hidden="true" />
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-ink-muted">
            <span className="tabular-nums">
              Confirm <span className="font-bold text-brand">{detail.confirm}</span>
            </span>
            <span className="tabular-nums">
              Folio <span className="font-bold text-orange-600">{detail.reference}</span>
            </span>
            {detail.isGroup &&
            <span className="flex items-center gap-1">
                <LayersIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-semibold text-ink">{detail.groupCode}</span>
              </span>
            }
            {detail.confidential && <ConfidentialChip />}
            {(detail.birthdayGuestIds?.length ?? 0) > 0 &&
            <span className="inline-flex items-center gap-1 text-pink-600" title="Birthday today">
                <CakeIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span className="hidden font-semibold sm:inline">Birthday</span>
              </span>
            }
          </div>
          <span className="ml-auto shrink-0 text-right">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-700">Balance</span>
            <span className="block text-sm font-bold tabular-nums text-ink">
              {formatVnd(detail.totals.folioBalance)}
            </span>
          </span>
        </header>

        {/* Narrow screens split the panel in two tabs so neither half is a long scroll. */}
        <div className="flex shrink-0 gap-1 border-b border-slate-200 bg-white px-3 pt-2 md:hidden">
          {(
          [
          { key: 'info', label: 'Booking info' },
          { key: 'stay', label: 'Stay & rooms' }] as
          const).
          map((tab) =>
          <button
            key={tab.key}
            type="button"
            onClick={() => setMobileTab(tab.key)}
            aria-current={mobileTab === tab.key ? 'true' : undefined}
            className={`flex-1 rounded-t-lg border-b-2 px-3 py-2 text-[13px] font-semibold transition-colors duration-150 ease-out ${
            mobileTab === tab.key ?
            'border-brand bg-brand-50 text-brand' :
            'border-transparent text-ink-muted hover:text-ink'}`
            }>
            
              {tab.label}
            </button>
          )}
        </div>

        <div className="scroll-thin min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 sm:px-4">
          {detail.confidential && <ConfidentialNotice />}
          <div className={`space-y-3 md:block ${mobileTab === 'info' ? '' : 'hidden'}`}>
          <Panel title="Identification" meta={<span className="text-[11px] text-ink-muted">Click a photo to view</span>}>
            <div className="grid gap-3 p-3 sm:grid-cols-2">
              {detail.identification.map((guest) =>
                <div key={`id-${guest.id}`} className="space-y-2">
                  <p className="truncate text-xs font-medium text-ink-muted">{guest.displayName}&rsquo;s</p>
                  <div className="flex items-center gap-2">
                    {guest.photos.map((photo, index) =>
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setPhotoGuest({ guest, index })}
                      aria-label={`View identification photo of ${guest.displayName}`}
                      className="h-10 w-10 overflow-hidden rounded-full border border-brand-200 ring-1 ring-transparent transition-colors duration-150 ease-out hover:ring-brand">
                      
                        <img src={photo} alt="" className="h-full w-full object-cover" />
                      </button>
                    )}
                    {guest.idCardUrl &&
                    <button
                      type="button"
                      onClick={() => setPhotoGuest({ guest, index: guest.photos.length })}
                      aria-label={`View ID document of ${guest.displayName}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-brand transition-colors duration-150 ease-out hover:bg-brand-100">
                      
                        <IdCardIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    }
                    {Array.from({ length: guest.photoSlots }).map((_, index) =>
                    <button
                      key={`slot-${index}`}
                      type="button"
                      aria-label={`Add ID photo for ${guest.displayName}`}
                      onClick={() => setProfileGuest(guest)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-slate-300 text-ink-faint transition-colors duration-150 ease-out hover:border-brand hover:text-brand">
                      
                        <PlusIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {guest.photos.length === 0 && !guest.idCardUrl &&
                  <p className="flex items-center gap-1.5 text-[11px] text-amber-600">
                      <ScanFaceIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                      No photo captured yet
                    </p>
                  }
                </div>
                )}
            </div>
          </Panel>

          <Panel title="Booker information">
            <div className="grid items-stretch gap-3 p-3 sm:grid-cols-[minmax(0,1fr)_14rem]">
              <dl className="min-w-0">
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 pb-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Booker</dt>
                  <dd className="text-sm font-bold text-ink">{detail.booker.name}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 py-2">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {detail.booker.phone === 'No phone number' ?
                      <PhoneOffIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" /> :

                      <PhoneIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                      }
                    Phone
                  </dt>
                  <dd
                      className={`text-xs font-medium ${
                      detail.booker.phone === 'No phone number' ? 'text-ink-faint' : 'tabular-nums text-ink'}`
                      }>
                      
                    {detail.booker.phone}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 py-2">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <Building2Icon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                    Company
                  </dt>
                  <dd className="text-xs font-medium text-ink">{detail.booker.company}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 py-2">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <CircleCheckIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                    Status
                  </dt>
                  <dd className="text-xs font-medium text-ink">{detail.status}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-2">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <StickyNoteIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                    Note
                  </dt>
                  <dd className="text-right text-xs font-medium text-ink">{detail.booker.note}</dd>
                </div>
              </dl>

              <div className="flex h-full flex-col gap-2">
                <button
                    type="button"
                    onClick={() => setRegistrationOpen(true)}
                    className="flex min-h-0 flex-1 flex-col rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-left transition-colors duration-150 ease-out hover:border-brand-300 hover:bg-brand-50/60">
                    
                  <span className="flex items-center gap-2 text-xs font-semibold text-ink">
                    <FileTextIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                    Registration Card
                    <ChevronRightIcon className="ml-auto h-4 w-4 text-ink-faint" aria-hidden="true" />
                  </span>
                  {detail.registrationCard.signed && detail.registrationCard.signatureUrl ?
                    <>
                      <span className="mt-1.5 flex min-h-0 flex-1 items-center rounded-md border border-slate-300 bg-white px-2">
                        <img
                          src={detail.registrationCard.signatureUrl}
                          alt={`Signature of ${detail.registrationCard.signedBy}`}
                          className="h-12 w-full object-contain" />
                        
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                        <SignatureIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                        Signed · {detail.registrationCard.signedAt}
                      </span>
                    </> :

                    <span className="mt-1.5 flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-1 rounded-md border border-dashed border-slate-300 bg-white">
                      <SignatureIcon className="h-4 w-4 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                      <span className="text-[11px] font-medium text-amber-600">{detail.registrationCard.label}</span>
                    </span>
                    }
                </button>

                <button
                    type="button"
                    onClick={() => setGuestInfoOpen(true)}
                    className="flex w-full shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-left transition-colors duration-150 ease-out hover:border-brand-300 hover:bg-brand-50/60">
                    
                  <UserRoundIcon className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                  <span className="min-w-0 text-xs font-semibold text-ink">Guest Confirmation</span>
                  <ChevronRightIcon className="ml-auto h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Panel>
          </div>

          <Panel
            className={`md:block ${mobileTab === 'stay' ? '' : 'hidden'}`}
            title="Stay information &amp; rooms"
            meta={
            <span className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-ink-muted">
                  {detail.isGroup ? `Group booking · ${detail.rooms.length} rooms` : `${detail.rooms.length} room`}
                </span>
                <button
                type="button"
                onClick={() => setGuestsCollapsed((collapsed) => !collapsed)}
                aria-pressed={guestsCollapsed}
                title={guestsCollapsed ? 'Expand all guests' : 'Collapse all guests'}
                aria-label={guestsCollapsed ? 'Expand all guests' : 'Collapse all guests'}
                className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-brand transition-colors duration-150 ease-out hover:bg-brand-50">
                
                  {guestsCollapsed ?
                <ChevronsUpDownIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> :

                <ChevronsDownUpIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                }
                </button>
              </span>
            }>
            
            {!detail.stay.sameDates &&
            <p className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-1.5 text-[11px] text-amber-600">
                <CalendarRangeIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                Check-in and check-out differ per room.
              </p>
            }

            <ul className="space-y-2 p-3">
              {detail.rooms.map((room) =>
              <RoomCard
                key={room.id}
                room={room}
                collapsed={guestsCollapsed}
                birthdayGuestIds={detail.birthdayGuestIds}
                onOpenProfile={setProfileGuest} />

              )}
            </ul>

            <div className="border-t border-slate-100 bg-slate-50/70 px-3 py-2.5">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-2">
                <span className="text-xs text-ink-muted">
                  Rate {detail.rate.rateCodes.length > 1 ? 'Codes' : 'Code'}
                </span>
                <ul className="flex flex-wrap justify-end gap-1.5">
                  {detail.rate.rateCodes.map((entry) =>
                  <li
                    key={entry.code}
                    className="flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink ring-1 ring-slate-200">
                    
                      <TagIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                      {entry.code}
                      {detail.rate.rateCodes.length > 1 &&
                    <span className="font-normal text-ink-muted">· rm {entry.rooms.join(', ')}</span>
                    }
                    </li>
                  )}
                </ul>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <dt className="flex items-center gap-1 text-xs text-ink-muted">
                    Rate Breakdown
                    <ArrowRightIcon className="h-3 w-3 text-ink-faint" strokeWidth={1.8} aria-hidden="true" />
                  </dt>
                  <dd className="text-xs font-medium tabular-nums text-ink">{detail.rate.breakdownAmount}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs text-ink-muted">Total Rooms / Guests</dt>
                  <dd className="text-xs font-medium tabular-nums text-ink">
                    {detail.totals.rooms} / {detail.totals.guests}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs text-ink-muted">Room charges</dt>
                  <dd className="text-xs font-medium tabular-nums text-ink">{formatVnd(detail.totals.roomTotal)}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs text-ink-muted">Special services</dt>
                  <dd className="text-xs font-medium tabular-nums text-ink">{formatVnd(detail.totals.serviceTotal)}</dd>
                </div>
              </dl>

              <div className="mt-2.5 flex items-center justify-between border-t border-slate-200 pt-2.5">
                <span className="text-sm font-semibold text-ink">
                  Total
                  <span className="ml-1.5 text-[11px] font-normal text-ink-muted">rooms + services</span>
                </span>
                <span className="text-base font-bold tabular-nums text-ink">{formatVnd(detail.totals.total)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-brand">
                  Folio Balance
                  <span className="ml-1.5 text-[11px] font-normal text-ink-muted">
                    rooms + {detail.totals.consumedServices} service{detail.totals.consumedServices === 1 ? '' : 's'}{' '}
                    used
                  </span>
                </span>
                <span className="text-base font-bold tabular-nums text-brand">
                  {formatVnd(detail.totals.folioBalance)}
                </span>
              </div>
            </div>
          </Panel>

          <div className={`gap-3 md:grid lg:grid-cols-2 ${mobileTab === 'info' ? 'grid' : 'hidden'}`}>
            <Panel title="Payment information">
              {detail.paymentInfo && (
                <div className="divide-y divide-slate-100 border-b border-slate-100 px-3 py-1.5 text-xs">
                  <div className="flex items-center justify-between gap-3 py-1.5">
                    <span className="text-ink-muted">Payment method</span>
                    <span className="font-medium text-ink">{detail.paymentInfo.method || '—'}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-1.5">
                    <span className="text-ink-muted">Currency</span>
                    <span className="font-medium tabular-nums text-ink">
                      {detail.paymentInfo.currency}
                      {detail.paymentInfo.currency !== 'VND' &&
                        ` · 1 = ${Number(detail.paymentInfo.exchangeRate || 1).toLocaleString('en-US')} VND`}
                    </span>
                  </div>
                  {detail.paymentInfo.externalId && (
                    <div className="flex items-center justify-between gap-3 py-1.5">
                      <span className="text-ink-muted">External ID</span>
                      <span className="font-medium tabular-nums text-ink">{detail.paymentInfo.externalId}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3 py-1.5">
                    <span className="text-ink-muted">Discount</span>
                    <span
                      className={`font-medium tabular-nums ${
                        Number(detail.paymentInfo.discount) > 0 ? 'text-emerald-700' : 'text-ink-faint'
                      }`}
                    >
                      {Number(detail.paymentInfo.discount) > 0
                        ? detail.paymentInfo.discountType === 'percent'
                          ? `${detail.paymentInfo.discount}%${
                              detail.paymentInfo.discountAmount
                                ? ` (-${formatVnd(detail.paymentInfo.discountAmount)})`
                                : ''
                            }`
                          : `-${formatVnd(Number(detail.paymentInfo.discount))}`
                        : 'None'}
                    </span>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 p-3">
                {detail.payment.map((flag) =>
                <Flag key={flag.label} label={flag.label} value={flag.value} />
                )}
              </div>
            </Panel>

            <Panel title="Seller information">
              <div className="p-3">
                <div className="flex items-center justify-between gap-3 py-1">
                  <span className="text-xs text-ink-muted">Market Business</span>
                  <span className="text-xs font-medium text-ink">{detail.seller.marketBusiness}</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 py-1.5">
                  <span className="text-xs text-ink-muted">Market Channel</span>
                  <span className="text-xs font-medium text-ink">{detail.seller.marketChannel}</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-1.5">
                  <span className="text-xs text-ink-muted">Sub Segment</span>
                  <span className="text-xs font-medium text-ink">{detail.seller.subSegment}</span>
                </div>
              </div>
            </Panel>
          </div>

          {detail.checkinOnline &&
          <Panel
            className={`md:block ${mobileTab === 'info' ? '' : 'hidden'}`}
            title="Online check-in portal">
            
              <a
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 transition-colors duration-150 ease-out hover:bg-brand-50/50">
              
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                  <ScanFaceIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-ink">Open guest details &amp; ID photos</span>
                  <span className="block text-[11px] text-ink-muted">Opens in a new tab</span>
                </span>
                <ExternalLinkIcon
                className="ml-auto h-4 w-4 shrink-0 text-ink-faint"
                strokeWidth={1.8}
                aria-hidden="true" />
              
              </a>
            </Panel>
          }
        </div>

        <BookingFooterActions
          state={detail.footerState}
          isGroup={detail.isGroup}
          groupCode={detail.groupCode}
          rooms={detail.rooms}
          onClose={onClose}
          onAction={onAction} />
        
      </motion.aside>

      <AnimatePresence>
        {profileGuest && (
          <GuestProfileModal
            guest={profileGuest}
            onSave={onUpdateGuest}
            onClose={() => setProfileGuest(null)}
          />
        )}
        {photoGuest &&
        <PhotoViewerModal
          guest={photoGuest.guest}
          startIndex={photoGuest.index}
          onClose={() => setPhotoGuest(null)} />

        }
        {registrationOpen && (
          <RegistrationCardModal
            detail={detail}
            onSaveSignature={onSaveSignature}
            onClose={() => setRegistrationOpen(false)}
          />
        )}
        {guestInfoOpen && <GuestInformationModal detail={detail} onClose={() => setGuestInfoOpen(false)} />}
      </AnimatePresence>
    </div>);

}
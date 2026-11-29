import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import { CakeIcon, CalendarPlusIcon, CheckIcon, Maximize2Icon, Minimize2Icon, PencilIcon, Trash2Icon, UserPlusIcon, XIcon } from 'lucide-react';
import {
  applyProfileForm,
  buildGuestStayDetail,
  guestDisplayName,
  isBirthdayToday,
  type FutureStay,
  type GuestRecord,
  type HistoryStay } from
'../../data/guestProfiles';
import type { BookingDetail } from '../../data/reservations';
import { BookingDetailPanel } from '../reservation/BookingDetailPanel';
import { DuplicateNotice } from './DuplicateNotice';
import { GuestAvatar } from './GuestAvatar';
import { HistoryTotalsRow } from './HistoryTotalsRow';
import { ProfileSummaryStrip } from './ProfileSummaryStrip';
import { ProfileTab } from './ProfileTab';
import { StatisticTab } from './StatisticTab';
import { StayTable } from './StayTable';
import { futureColumns, historyColumns } from './stayColumns';

type Tab = 'profile' | 'statistic' | 'future' | 'history';

type GuestProfileDrawerProps = {
  guest: GuestRecord;
  duplicates: GuestRecord[];
  /** "create" opens a blank draft straight in edit mode (from "+ Guest"). */
  mode?: 'view' | 'create';
  onClose: () => void;
  onSave: (guest: GuestRecord) => void;
  onDelete: (guest: GuestRecord) => void;
  onMerge: (keep: GuestRecord, drop: GuestRecord) => void;
  onOpenGuest: (guest: GuestRecord) => void;
  onNewReservation: (guest: GuestRecord) => void;
};

const ease = [0.23, 1, 0.32, 1] as const;

const secondaryBtn =
'flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12.5px] font-semibold text-ink transition-colors duration-150 hover:bg-slate-50';
const primaryBtn =
'flex h-8 items-center gap-1.5 rounded-lg bg-brand px-3 text-[12.5px] font-semibold text-white transition-colors duration-150 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40';

/** Guest profile detail — slides in below the top nav. Also hosts the "+ Guest" create flow. */
export function GuestProfileDrawer({
  guest,
  duplicates,
  mode = 'view',
  onClose,
  onSave,
  onDelete,
  onMerge,
  onOpenGuest,
  onNewReservation
}: GuestProfileDrawerProps) {
  const creating = mode === 'create';
  const [tab, setTab] = useState<Tab>('profile');
  const [editing, setEditing] = useState(creating);
  const [wide, setWide] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [stayDetail, setStayDetail] = useState<BookingDetail | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const name = guestDisplayName(guest);

  useEffect(() => {
    setTab('profile');
    setEditing(creating);
    setConfirmDelete(false);
    setStayDetail(null);
  }, [guest.id, creating]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (stayDetail) setStayDetail(null);else
      onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose, stayDetail]);

  const tabs: {key: Tab;label: string;count?: number;}[] = creating ?
  [{ key: 'profile', label: 'Profile' }] :
  [
  { key: 'profile', label: 'Profile' },
  { key: 'statistic', label: 'Statistic' },
  { key: 'future', label: 'Future', count: guest.future.length },
  { key: 'history', label: 'History', count: guest.history.length }];

  const editable = tab === 'profile' || tab === 'statistic';
  const openStay = (stay: FutureStay | HistoryStay) => setStayDetail(buildGuestStayDetail(guest, stay));

  const save = () => {
    const form = formRef.current;
    if (!form) return;
    const next = applyProfileForm(guest, form);
    if (creating && !next.firstName && !next.lastName) {
      toast.error('Enter a first or last name to create the profile');
      return;
    }
    onSave(next);
    if (!creating) setEditing(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease }}
        onClick={onClose}
        className="fixed inset-x-0 bottom-0 top-[104px] z-40 bg-ink/40 xl:top-16" />
      
      <motion.aside
        role="dialog"
        aria-label={creating ? 'New guest profile' : `Guest profile ${name}`}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.28, ease }}
        className={`fixed bottom-0 right-0 top-[104px] z-50 flex w-full flex-col bg-slate-50 shadow-2xl xl:top-16 ${
        wide ? 'max-w-none' : 'max-w-[44rem]'}`
        }>
        
        <header className="shrink-0 border-b border-brand-100 bg-brand-50">
          <div className="flex items-center gap-3 px-4 pt-2.5">
            {creating ?
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <UserPlusIcon className="h-4 w-4" aria-hidden="true" />
              </span> :

            <GuestAvatar guest={guest} />
            }
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-[16px] font-bold leading-tight text-ink">{creating ? 'New guest profile' : name}</h2>
              <p className="mt-0.5 flex items-center gap-2 text-[11.5px] text-ink-muted">
                <span className="font-semibold tabular-nums text-brand-700">#{guest.id}</span>
                <span className="h-3 w-px bg-brand-200" aria-hidden="true" />
                <span>
                  {creating ? 'Created' : 'Joined'} <span className="font-semibold tabular-nums text-ink">{guest.joined}</span>
                </span>
              </p>
            </div>
            {!creating && isBirthdayToday(guest) &&
            <span
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 text-[11.5px] font-semibold text-pink-600 shadow-sm"
              title="Birthday today">
              
                <CakeIcon className="h-4 w-4 text-pink-500" aria-hidden="true" />
                <span className="hidden sm:inline">Birthday today</span>
              </span>
            }
            {wide && !creating &&
            <div className="hidden min-w-0 lg:block">
                <ProfileSummaryStrip guest={guest} inline />
              </div>
            }
            <button
              type="button"
              onClick={() => setWide((value) => !value)}
              aria-label={wide ? 'Show as side panel' : 'Show full screen'}
              title={wide ? 'Side panel' : 'Full screen'}
              className="ml-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink lg:flex">
              
              {wide ? <Minimize2Icon className="h-4 w-4" aria-hidden="true" /> : <Maximize2Icon className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>

          <div role="tablist" aria-label="Guest profile sections" className="mt-1.5 flex gap-1 overflow-x-auto px-3">
            {tabs.map((entry) => {
              const active = entry.key === tab;
              return (
                <button
                  key={entry.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(entry.key)}
                  className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 py-2 text-[12.5px] font-semibold transition-colors duration-150 ${
                  active ? 'text-brand' : 'text-ink-muted hover:text-ink'}`
                  }>
                  
                  {entry.label}
                  {entry.count !== undefined &&
                  <span className={`rounded-full px-1.5 text-[10.5px] tabular-nums ${active ? 'bg-brand text-white' : 'bg-white text-ink-muted ring-1 ring-slate-200'}`}>
                      {entry.count}
                    </span>
                  }
                  {active && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand" />}
                </button>);

            })}
          </div>
        </header>

        <form
          ref={formRef}
          onSubmit={(event) => {
            event.preventDefault();
            if (editing) save();
          }}
          className="scroll-thin min-h-0 flex-1 space-y-2.5 overflow-y-auto p-3">
          
          {!creating &&
          <div className={wide ? 'lg:hidden' : ''}>
              <ProfileSummaryStrip guest={guest} />
            </div>
          }
          {!creating && duplicates.length > 0 &&
          <DuplicateNotice guest={guest} matches={duplicates} onOpen={onOpenGuest} onMerge={(other) => onMerge(guest, other)} />
          }

          {tab === 'profile' && <ProfileTab guest={guest} editing={editing} wide={wide} />}
          {tab === 'statistic' && <StatisticTab guest={guest} editing={editing} wide={wide} />}
          {tab === 'future' &&
          <StayTable
            rows={guest.future}
            columns={futureColumns}
            rowKey={(row) => row.folio}
            onRowClick={openStay}
            emptyText="No upcoming reservations for this guest." />

          }
          {tab === 'history' &&
          <StayTable
            rows={guest.history}
            columns={historyColumns}
            rowKey={(row) => row.folio}
            onRowClick={openStay}
            footer={<HistoryTotalsRow rows={guest.history} />}
            emptyText="This guest has no stay history yet." />

          }
        </form>

        <footer className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white px-4 py-2.5">
          {creating ?
          <>
              <span className="mr-auto hidden text-[12px] text-ink-muted sm:inline">Fill in what you know — everything else can be added later.</span>
              <button type="button" onClick={onClose} className={`${secondaryBtn} ml-auto sm:ml-0`}>
                <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Cancel
              </button>
              <button type="button" onClick={save} className={primaryBtn}>
                <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Create profile
              </button>
            </> :
          confirmDelete ?
          <>
              <span className="mr-auto min-w-0 text-[12px] text-ink-muted">
                Delete profile <span className="font-semibold text-ink">#{guest.id}</span>? This can't be undone.
              </span>
              <button type="button" onClick={() => setConfirmDelete(false)} className={secondaryBtn}>
                Cancel
              </button>
              <button
              type="button"
              onClick={() => onDelete(guest)}
              className="flex h-8 items-center gap-1.5 rounded-lg bg-rose-600 px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-rose-700">
              
                <Trash2Icon className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            </> :
          editing ?
          <>
              <span className="mr-auto text-[12px] text-ink-muted">Editing profile</span>
              <button type="button" onClick={() => setEditing(false)} className={secondaryBtn}>
                Cancel
              </button>
              <button type="button" onClick={save} className={primaryBtn}>
                <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Save
              </button>
            </> :

          <>
              <button type="button" onClick={onClose} className={secondaryBtn} aria-label="Close guest profile">
                <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
              <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              aria-label="Delete profile"
              title="Delete profile"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-2.5 text-[12.5px] font-semibold text-rose-600 transition-colors duration-150 hover:bg-rose-50">
              
                <Trash2Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Delete</span>
              </button>
              <span className="ml-auto" />
              <button
              type="button"
              onClick={() => onNewReservation(guest)}
              className="flex h-8 items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 text-[12.5px] font-semibold text-brand-700 transition-colors duration-150 hover:bg-brand-100">
              
                <CalendarPlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">New Reservation</span>
                <span className="sm:hidden">Book</span>
              </button>
              <button type="button" disabled={!editable} onClick={() => setEditing(true)} className={primaryBtn}>
                <PencilIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Edit
              </button>
            </>
          }
        </footer>
      </motion.aside>

      {/* Booking detail opens above the profile drawer, identical to the Reservation panel. */}
      <div className="relative z-[60]">
        <AnimatePresence>
          {stayDetail && <BookingDetailPanel key={stayDetail.reference} detail={stayDetail} onClose={() => setStayDetail(null)} />}
        </AnimatePresence>
      </div>
    </>);

}
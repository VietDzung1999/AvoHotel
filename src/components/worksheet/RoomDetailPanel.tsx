import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  XIcon,
  CakeIcon,
  CrownIcon,
  MailIcon,
  MaximizeIcon,
  MinimizeIcon,
  LayersIcon,
  UserIcon,
  TriangleAlertIcon,
  RotateCcwIcon,
  ClipboardListIcon,
  ReceiptTextIcon,
  SparklesIcon } from
'lucide-react';
import {
  discrepancyStyles,
  guestDisplayName,
  guestStatusStyles,
  hkStateStyles,
  postingCategories,
  roomTagCatalog,
  type HkState,
  type RoomOccupancy,
  type WorksheetRoom } from
'../../data/worksheet';
import { RoomBillsSection } from './RoomBillsSection';
import { ConfidentialChip, ConfidentialNotice } from '../ConfidentialBadge';
import { AmenitySection } from './AmenitySection';
import { CleaningIcon, OccupancyStatus } from './statusIcons';

export type RoomDraft = {hkState: HkState;occupancy: RoomOccupancy;tags: string[];};

type RoomDetailPanelProps = {
  room: WorksheetRoom;
  onClose: () => void;
  onSave: (draft: RoomDraft) => void;
  onOpenPostItem: (categoryCode: string) => void;
  onOpenAmenityPosting: () => void;
};

type PanelTab = 'overview' | 'hk' | 'amenity';

const ease = [0.23, 1, 0.32, 1] as const;

const hkChoices: HkState[] = ['Inspected', 'Clean', 'Dirty', 'TouchUp'];
const occupancyChoices: RoomOccupancy[] = ['Occupied', 'Vacant'];
const blockChoices: RoomOccupancy[] = ['Out of Order', 'Out of Inventory', 'Out of Service'];

const panelTabs: {key: PanelTab;label: string;Icon: typeof ClipboardListIcon;}[] = [
{ key: 'overview', label: 'Overview', Icon: ClipboardListIcon },
{ key: 'hk', label: 'HK Post', Icon: ReceiptTextIcon },
{ key: 'amenity', label: 'Amenity', Icon: SparklesIcon }];


const sameTags = (a: string[], b: string[]) => a.length === b.length && a.every((tag) => b.includes(tag));

/** Room detail sidebar — half width by default, expandable to the full work area. */
export function RoomDetailPanel({
  room,
  onClose,
  onSave,
  onOpenPostItem,
  onOpenAmenityPosting
}: RoomDetailPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState<PanelTab>('overview');
  const [draft, setDraft] = useState<RoomDraft>({
    hkState: room.hkState,
    occupancy: room.occupancy,
    tags: room.tags
  });

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const dirty =
  draft.hkState !== room.hkState || draft.occupancy !== room.occupancy || !sameTags(draft.tags, room.tags);

  const toggleTag = (tag: string) =>
  setDraft((current) => ({
    ...current,
    tags: current.tags.includes(tag) ? current.tags.filter((entry) => entry !== tag) : [...current.tags, tag]
  }));

  const roomInfoSection =
  <Section title="Room information">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
        <Info label="HK status">
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span className={`h-2.5 w-2.5 rounded-full ${hkStateStyles[draft.hkState].dot}`} aria-hidden="true" />
            {draft.hkState}
          </span>
        </Info>
        <Info label="Sys status">
          <OccupancyStatus occupancy={draft.occupancy} size="md" />
        </Info>
        <Info label="Guest status">
          <span className={`font-semibold ${guestStatusStyles[room.guestStatus]}`}>
            {room.guestStatus === 'No Guest' ? '—' : room.guestStatus}
          </span>
        </Info>
        <Info label="Room type">{room.roomType}</Info>
        <Info label="Location">
          {room.building} · {room.floor}
        </Info>
        <Info label="Group">
          {room.groupCode ?
        <span className="flex items-center gap-1 font-semibold text-ink">
              <LayersIcon className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              {room.groupCode}
            </span> :

        '—'
        }
        </Info>
        <Info label="Arrival">{room.arrival}</Info>
        <Info label="Departure">{room.departure}</Info>
        <Info label="Next arrival">{room.nextArrival ?? '—'}</Info>
        <Info label="Assign to">{room.attendant ?? '—'}</Info>
        <Info label="Unit / Time">
          {room.workUnit} · {room.standardTime}′
        </Info>
        <Info label="Servicing">
          {room.cleaningBy ?
        <span className="flex items-center gap-1.5 font-semibold text-ink">
              <CleaningIcon className="h-4 w-4" />
              {room.cleaningBy.staff}
            </span> :

        '—'
        }
        </Info>
      </dl>

      {room.note && <p className="mt-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[12px] text-ink">Note: {room.note}</p>}

      {room.discrepancy &&
    <p
      className={`mt-2 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold ring-1 ${
      discrepancyStyles[room.discrepancy].chip}`
      }>
      
          <TriangleAlertIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Room discrepancy: {discrepancyStyles[room.discrepancy].label}
        </p>
    }

      <div className="mt-2.5">
        <div className="mb-0.5 flex items-center justify-between gap-2">
          <h4 className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">Guests in room</h4>
          <span className="text-[11px] tabular-nums text-ink-muted">{room.guests.length} pax</span>
        </div>
        {room.guests.length === 0 ?
      <p className="text-[12.5px] text-ink-muted">No guest in house for this room.</p> :

      <ul className="divide-y divide-slate-100">
            {room.guests.map((guest) =>
        <li
          key={guest.id}
          className={`flex flex-col gap-y-0.5 py-1.5 ${expanded ? 'lg:flex-row lg:items-center lg:gap-x-3' : ''}`}>
          
                <span className="flex min-w-0 items-center gap-2">
                  <UserIcon
              className={`h-4 w-4 shrink-0 ${guest.gender === 'F' ? 'text-pink-500' : 'text-brand'}`}
              aria-label={guest.gender === 'F' ? 'Female' : 'Male'} />
            
                  <span className="truncate text-[13px] font-semibold text-ink">{guestDisplayName(guest)}</span>
                  {guest.birthdayToday &&
            <>
                      <CakeIcon
                className="h-3.5 w-3.5 shrink-0 text-pink-500 lg:hidden"
                aria-label="Birthday today" />
              
                      <span className="hidden shrink-0 items-center gap-1 rounded bg-pink-50 px-1.5 py-0.5 text-[11px] font-semibold text-pink-700 lg:inline-flex">
                        <CakeIcon className="h-3 w-3" aria-hidden="true" />
                        Birthday today
                      </span>
                    </>
            }
                  {guest.vip && <CrownIcon className="h-3.5 w-3.5 shrink-0 text-brand" aria-label="VIP" />}
                  {guest.email &&
            <MailIcon className="h-3.5 w-3.5 shrink-0 text-ink-faint" aria-label="Email on file" />
            }
                </span>
                <span
            className={`flex items-center gap-2 pl-6 text-[11.5px] text-ink-muted ${
            expanded ? 'lg:ml-auto lg:pl-0' : ''}`
            }>
            
                  <span className="shrink-0">{guest.country}</span>
                  <span className="shrink-0 tabular-nums">
                    {guest.arrival} → {guest.departure}
                  </span>
                </span>
              </li>
        )}
          </ul>
      }
      </div>
    </Section>;


  const tagsSection =
  <Section title="Room tags" aside={`${draft.tags.length} selected`}>
      <div className="flex flex-wrap gap-1.5">
        {roomTagCatalog.map((tag) => {
        const active = draft.tags.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            onClick={() => toggleTag(tag)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11.5px] font-semibold transition-colors ${
            active ?
            'border-brand bg-brand-50 text-brand-700' :
            'border-slate-200 bg-white text-ink-muted hover:border-brand-200 hover:text-ink'}`
            }>
            
              {tag}
              {active && <XIcon className="h-3 w-3" aria-hidden="true" />}
            </button>);

      })}
      </div>
    </Section>;


  const statusSection =
  <Section title="Change status">
      <div className="space-y-1.5">
      <div className="flex flex-wrap gap-1.5">
        {hkChoices.map((state) => {
          const active = draft.hkState === state;
          return (
            <button
              key={state}
              type="button"
              onClick={() => setDraft((current) => ({ ...current, hkState: state }))}
              aria-pressed={active}
              className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold transition-colors ${
              active ?
              'border-brand bg-brand-50 text-brand-700' :
              'border-slate-200 bg-white text-ink-muted hover:border-brand-200 hover:text-ink'}`
              }>
              
              <span className={`h-2.5 w-2.5 rounded-full ${hkStateStyles[state].dot}`} aria-hidden="true" />
              {state}
            </button>);

        })}
        <button
          type="button"
          disabled={draft.hkState !== 'Inspected'}
          onClick={() => setDraft((current) => ({ ...current, hkState: 'Clean' }))}
          className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12.5px] font-semibold text-ink-muted transition-colors hover:border-rose-200 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40">
          
          <RotateCcwIcon className="h-3.5 w-3.5" aria-hidden="true" />
          Cancel Inspected
        </button>
      </div>
      {[occupancyChoices, blockChoices].map((row, index) =>
      <div key={index} className="flex flex-wrap gap-1.5">
          {row.map((state) => {
          const active = draft.occupancy === state;
          return (
            <button
              key={state}
              type="button"
              onClick={() => setDraft((current) => ({ ...current, occupancy: state }))}
              aria-pressed={active}
              className={`flex h-9 items-center rounded-lg border px-3 text-[12.5px] font-semibold transition-colors ${
              active ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-200 hover:bg-slate-50'}`
              }>
              
                <OccupancyStatus occupancy={state} size="md" />
              </button>);

        })}
        </div>
      )}
      </div>
    </Section>;


  const hkPostSection =
  <Section title="HouseKeeping Posting" aside={`${postingCategories.length} groups`}>
      <ul className="grid grid-cols-4 gap-1.5 xl:grid-cols-5">
        {postingCategories.map((category) =>
      <li key={category.code}>
            <button
          type="button"
          onClick={() => onOpenPostItem(category.code)}
          className="flex h-[3.25rem] w-full flex-col justify-between rounded-lg border border-slate-200 bg-white px-1.5 py-1.5 text-left transition-colors hover:border-brand-300 hover:bg-brand-50">
          
              <span className="flex items-center gap-1">
                <span className="rounded bg-slate-100 px-1 py-0.5 text-[9.5px] font-semibold tabular-nums text-ink-muted">
                  {category.code}
                </span>
                {category.net &&
            <span className="rounded bg-amber-50 px-1 py-0.5 text-[9.5px] font-bold uppercase text-amber-700">
                    Net
                  </span>
            }
                <span className="ml-auto text-[9.5px] tabular-nums text-ink-faint">{category.items.length}</span>
              </span>
              <span className="truncate text-[11.5px] font-bold uppercase tracking-wide text-ink">
                {category.label}
              </span>
            </button>
          </li>
      )}
      </ul>
    </Section>;


  return (
    <>
      <motion.div
        key="worksheet-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease }}
        onClick={onClose}
        className="absolute inset-0 z-40 bg-ink/40" />
      
      <motion.aside
        key="worksheet-panel"
        role="dialog"
        aria-label={`Information room ${room.number}`}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.28, ease }}
        className={`absolute inset-y-0 right-0 z-40 flex w-full flex-col bg-slate-50 shadow-2xl transition-[max-width] duration-200 ease-out ${
        expanded ? 'sm:max-w-none' : 'sm:max-w-[50%]'}`
        }>
        
        <header className="flex shrink-0 items-center gap-2.5 border-b border-brand-100 bg-brand-50 px-3 py-2 sm:px-4">
          <span className="flex shrink-0 items-baseline gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-700">Room</span>
            <span className="text-xl font-bold leading-none tabular-nums text-ink sm:text-2xl">{room.number}</span>
          </span>
          <span className="h-7 w-px shrink-0 bg-brand-200" aria-hidden="true" />
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-ink-muted">
            <span className="tabular-nums">
              Confirm <span className="font-bold text-brand">{room.confirmNo}</span>
            </span>
            <span className="tabular-nums">
              Folio <span className="font-bold text-orange-600">{room.folioNo}</span>
            </span>
            {room.confidential && <ConfidentialChip />}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-pressed={expanded}
              title={expanded ? 'Show as half-width sidebar' : 'Show full screen'}
              aria-label={expanded ? 'Show as half-width sidebar' : 'Show full screen'}
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink sm:flex">
              
              {expanded ?
              <MinimizeIcon className="h-4 w-4" aria-hidden="true" /> :

              <MaximizeIcon className="h-4 w-4" aria-hidden="true" />
              }
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close room detail"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
              
              <XIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {!expanded &&
        <div
          role="tablist"
          aria-label="Room detail sections"
          className="flex shrink-0 gap-1 border-b border-slate-200 bg-white px-2.5 py-1.5">
          
            {panelTabs.map((entry) => {
            const active = tab === entry.key;
            return (
              <button
                key={entry.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(entry.key)}
                className={`flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-semibold transition-colors ${
                active ? 'bg-brand-50 text-brand' : 'text-ink-muted hover:text-ink'}`
                }>
                
                  <entry.Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {entry.label}
                </button>);

          })}
          </div>
        }

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-2.5">
          {room.confidential &&
          <div className="mb-2.5">
              <ConfidentialNotice />
            </div>
          }
          {expanded ?
          <div className="grid gap-2.5 xl:grid-cols-2">
              <div className="min-w-0 space-y-2.5">
                {roomInfoSection}
                {statusSection}
                {tagsSection}
                <RoomBillsSection room={room} />
              </div>
              <div className="min-w-0 space-y-2.5">
                {hkPostSection}
                <AmenitySection room={room} onOpenPosting={onOpenAmenityPosting} />
              </div>
            </div> :

          <div className="min-w-0 space-y-2.5">
              {tab === 'overview' &&
            <>
                  {roomInfoSection}
                  {statusSection}
                  {tagsSection}
                </>
            }
              {tab === 'hk' &&
            <>
                  <RoomBillsSection room={room} />
                  {hkPostSection}
                </>
            }
              {tab === 'amenity' && <AmenitySection room={room} onOpenPosting={onOpenAmenityPosting} />}
            </div>
          }
        </div>

        {dirty &&
        <footer className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white px-3 py-2.5 sm:px-4">
            <p className="flex min-w-0 items-center gap-1.5 text-[12px] font-semibold text-amber-700">
              <TriangleAlertIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Unsaved changes</span>
            </p>
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <button
              type="button"
              onClick={() => setDraft({ hkState: room.hkState, occupancy: room.occupancy, tags: room.tags })}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] font-semibold text-ink-muted transition-colors hover:text-ink">
              
                Cancel
              </button>
              <button
              type="button"
              onClick={() => onSave(draft)}
              className="h-9 rounded-lg bg-brand px-5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600">
              
                Save
              </button>
            </div>
          </footer>
        }
      </motion.aside>
    </>);

}

function Section({ title, aside, children }: {title: string;aside?: React.ReactNode;children: React.ReactNode;}) {
  return (
    <section aria-label={title} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-slate-600">{title}</h3>
        {typeof aside === 'string' ? <span className="text-[11px] text-ink-muted">{aside}</span> : aside}
      </header>
      <div className="px-2.5 py-2">{children}</div>
    </section>);

}

function Info({ label, children }: {label: string;children: React.ReactNode;}) {
  return (
    <div className="min-w-0">
      <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className="truncate text-[12.5px] text-ink">{children}</dd>
    </div>);

}
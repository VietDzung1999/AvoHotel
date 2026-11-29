import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  XIcon,
  UserRoundIcon,
  CheckIcon,
  AlertTriangleIcon,
  UsersIcon,
  PencilIcon,
  PlayIcon,
  ClipboardListIcon } from
'lucide-react';
import {
  inspectionFloors,
  inspectionTimes,
  requestors,
  summarise,
  sortForTasks,
  expandRooms,
  findingsOf,
  formatStamp,
  hkStaffList,
  type InspectionRequest } from
'../../data/inspections';
import { useInspections } from '../../contexts/InspectionContext';
import { InspectionStatusChip, GroupBadge, RoomCell } from '../inspections/InspectionStatusChip';
import { SummaryCards } from '../inspections/SummaryCards';
import { QueueFilters } from '../inspections/QueueFilters';
import { ModuleIcon } from '../moduleIcons';
import { notify } from '../notify';

type CheckoutInspectionTasksPanelProps = {
  open: boolean;
  onClose: () => void;
  /** Room opened straight from a notification. */
  focusRoom?: string | null;
  onFocusHandled?: () => void;
};

const checklistIcon: Record<string, string> = {
  amenities: 'amenities',
  minibar: 'minibar',
  'lost-found': 'search',
  damage: 'maintenance',
  cleanliness: 'housekeeping'
};

function InspectionCard({
  task,
  room,
  onClose




}: {task: InspectionRequest;room: string;onClose: () => void;}) {
  const { startInspection, setChecklistResult, completeInspection, updateRemark } = useInspections();
  const [tab, setTab] = useState<'details' | 'timeline'>('details');
  const [remark, setRemark] = useState(task.hkRemark ?? '');
  const [editingRemark, setEditingRemark] = useState(false);

  useEffect(() => {
    setRemark(task.hkRemark ?? '');
    setEditingRemark(false);
  }, [task.id, task.hkRemark]);

  const editable = task.status === 'In Processing';
  const completed = task.status === 'Completed' || task.status === 'Confirmed';
  const failures = task.checklist.filter((item) => item.result === 'fail');
  const unresolved = task.checklist.some((item) => item.result === null);
  const remarkEditable = editable || editingRemark;
  /** Stored remark minus the generated "Flagged:" line, which renders as labels. */
  const generalRemark = (task.hkRemark ?? '').
  split('\n').
  filter((line) => !line.startsWith('Flagged:')).
  join('\n').
  trim();
  /** Flagged item labels travel to the front office ahead of the free-text note. */
  const composedRemark = [
  failures.length ? `Flagged: ${failures.map((item) => item.label).join(', ')}` : '',
  remark].

  filter((line) => line.trim()).
  join('\n');

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-slate-200 lg:shadow-none">
      <div className="shrink-0 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2 px-4 py-3">
          <span className="flex shrink-0 items-center gap-1.5 rounded-lg border-2 border-brand bg-brand-50 px-2.5 py-1">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-brand">Room</span>
            <span className="text-base font-bold tabular-nums text-brand">{room}</span>
          </span>
          <GroupBadge rooms={task.rooms} />
          <span className="w-full shrink-0 sm:ml-auto sm:w-auto">
            <InspectionStatusChip request={task} variant="hk" full />
          </span>
        </div>

        <div className="mx-4 mb-3 flex flex-wrap items-center gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink-muted ring-1 ring-slate-200">
            {task.rooms.length > 1 ?
            <UsersIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-label="Group booking" /> :

            <UserRoundIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            }
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{task.guest}</p>
            <p className="truncate text-xs text-ink-muted">
              {task.roomType} · {task.guests} guests
            </p>
          </div>
          <div className="shrink-0 text-right text-xs text-ink-muted">
            <p>Folio: {task.folio}</p>
            <p>Confirm ID: {task.confirmation}</p>
          </div>
        </div>

        <div className="mx-4 flex gap-4">
          {(['details', 'timeline'] as const).map((entry) =>
          <button
            key={entry}
            type="button"
            onClick={() => setTab(entry)}
            aria-current={tab === entry ? 'true' : undefined}
            className={`-mb-px border-b-2 px-1 pb-2 text-[13px] font-medium capitalize transition-colors ${
            tab === entry ? 'border-brand text-brand' : 'border-transparent text-ink-muted hover:text-ink'}`
            }>
            
              {entry}
            </button>
          )}
        </div>
      </div>

      <div className="scroll-hairline min-h-0 flex-1 overflow-y-auto px-4 py-3">
        {tab === 'timeline' ?
        <ol className="space-y-3">
            {task.timeline.map((entry, index) =>
          <li key={index} className="flex gap-3">
                <span className="flex flex-col items-center">
                  <span
                className={`mt-1 h-2.5 w-2.5 rounded-full ${entry.done ? 'bg-brand' : 'bg-slate-300'}`}
                aria-hidden="true" />
              
                  {index < task.timeline.length - 1 &&
              <span className="mt-1 h-6 w-px bg-slate-200" aria-hidden="true" />
              }
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-xs ${entry.done ? 'text-amber-600' : 'text-ink-faint'}`}>
                    {formatStamp(entry.time)}
                  </p>
                  <p className="text-[13px] text-ink">{entry.title}</p>
                  {entry.actor && <p className="text-xs text-ink-muted">{entry.actor}</p>}
                </div>
              </li>
          )}
          </ol> :

        <>
            {task.rooms.length > 1 &&
          <>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-ink">Group Rooms</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {task.rooms.map((entry) =>
              <li
                key={entry}
                className={`rounded-md px-2 py-0.5 text-[12px] font-medium tabular-nums ${
                entry === room ? 'bg-brand text-white' : 'bg-brand-50 text-brand'}`
                }>
                
                      {entry}
                    </li>
              )}
                </ul>
              </>
          }

            <h4 className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-ink">Inspection Information</h4>
            <dl className="mt-2 space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-ink">Requested By</dt>
                <dd className="text-right text-ink">{task.requestedBy}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-ink">HK Staff</dt>
                <dd className="text-right text-ink">{task.hkStaff ?? '–'}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-ink">Start Time</dt>
                <dd className="text-right text-ink">{task.startTime ?? '–'}</dd>
              </div>
              {task.status === 'Cancelled' ?
            <div className="flex justify-between gap-2">
                  <dt className="text-ink">Cancelled Time</dt>
                  <dd className="text-right text-ink">{task.cancelledTime ?? '–'}</dd>
                </div> :

            <>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink">Completed Time</dt>
                    <dd className="text-right text-ink">{task.completedTime ?? '–'}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink">Confirmed Time</dt>
                    <dd className="text-right text-ink">{task.confirmedTime ?? '–'}</dd>
                  </div>
                </>
            }
            </dl>

            <div className="mt-4 flex items-center gap-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-wide text-ink">Checklist</h4>

            </div>

            <ul className="mt-2 space-y-2">
              {task.checklist.map((item) =>
            <li key={item.id} className="rounded-lg border border-slate-200 px-3 py-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 text-ink-muted ring-1 ring-slate-200">
                      <ModuleIcon name={checklistIcon[item.id] ?? 'housekeeping'} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-ink">{item.label}</span>
                      <span className="block truncate text-[11px] text-ink-muted">{item.hint}</span>
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                    type="button"
                    disabled={!editable}
                    onClick={() => setChecklistResult(task.id, item.id, 'ok')}
                    aria-pressed={item.result === 'ok'}
                    aria-label={`${item.label} ${item.okLabel}`}
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    item.result === 'ok' ?
                    'border-emerald-500 bg-emerald-500 text-white' :
                    'border-slate-200 text-ink-faint hover:border-emerald-300'}`
                    }>
                    
                        <CheckIcon className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                      </button>
                      <button
                    type="button"
                    disabled={!editable}
                    onClick={() => setChecklistResult(task.id, item.id, 'fail', '')}
                    aria-pressed={item.result === 'fail'}
                    aria-label={`${item.label} failed`}
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    item.result === 'fail' ?
                    'border-rose-500 bg-rose-500 text-white' :
                    'border-slate-200 text-ink-faint hover:border-rose-300'}`
                    }>
                    
                        <AlertTriangleIcon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                </li>
            )}
            </ul>

            <h4 className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-ink">HK Remark</h4>

            {remarkEditable ?
          <div
            className={`mt-2 rounded-lg border p-2 focus-within:border-brand-300 ${
            failures.length && !remark.trim() ? 'border-rose-300' : 'border-slate-200'}`
            }>
            
                {failures.length > 0 &&
            <ul className="mb-1.5 flex flex-wrap gap-1.5" aria-label="Flagged items">
                    {failures.map((item) =>
              <li
                key={item.id}
                className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                
                        <AlertTriangleIcon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                        {item.label}
                      </li>
              )}
                  </ul>
            }

                <textarea
              value={remark}
              maxLength={250}
              onChange={(event) => setRemark(event.target.value)}
              placeholder={
              failures.length ?
              'Note what is wrong with the flagged items...' :
              'Add a note for the front office (optional)...'
              }
              aria-label="Housekeeping remark"
              className="h-16 w-full resize-none border-0 p-1 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-0" />
            
                <div className="flex items-center gap-2">
                  {failures.length > 0 && !remark.trim() &&
              <p className="text-[11px] text-rose-500">A note is required for flagged items.</p>
              }
                  <p className="ml-auto text-[11px] tabular-nums text-ink-faint">{remark.length}/250</p>
                </div>
              </div> :

          <div className="mt-2 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2">
                {failures.length > 0 &&
            <ul className="flex flex-wrap gap-1.5" aria-label="Flagged items">
                    {failures.map((item) =>
              <li
                key={item.id}
                className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                
                        <AlertTriangleIcon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                        {item.label}
                      </li>
              )}
                  </ul>
            }
                <p className="whitespace-pre-line px-1 text-[13px] text-ink-muted">
                  {generalRemark || (failures.length ? '' : 'No remark yet.')}
                </p>
              </div>
          }

          </>
        }
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-slate-100 p-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspection card"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-ink-muted transition-colors hover:bg-slate-50 hover:text-ink">
          
          <XIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>

        {task.status === 'Requested' &&
        <button
          type="button"
          onClick={() => {
            startInspection(task.id, hkStaffList[0]);
            notify.success({ title: `Inspection started · Room ${room}` });
          }}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-600">
          
            <PlayIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            Start Inspection
          </button>
        }

        {editable &&
        <button
          type="button"
          disabled={unresolved || failures.length > 0 && !remark.trim()}
          onClick={() => {
            completeInspection(task.id, composedRemark);
            notify.success({
              title: `Room ${room} · Inspection completed`,
              description: failures.length ?
              `${failures.length} finding(s) reported to the front office.` :
              'No findings · result sent to the front office.'
            });
          }}
          className="h-10 flex-1 rounded-lg bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40">
          
            Complete Inspection
          </button>
        }

        {completed && !editingRemark && task.status !== 'Confirmed' &&
        <button
          type="button"
          onClick={() => {
            /** Keep only the free-text part; flagged lines are rebuilt from the checklist. */
            setRemark(generalRemark);
            setEditingRemark(true);
          }}
          className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-600">
          
            <PencilIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            Edit
          </button>
        }

        {editingRemark &&
        <button
          type="button"
          onClick={() => {
            updateRemark(task.id, composedRemark);
            setEditingRemark(false);
            notify.success({ title: `Remark updated · Room ${room}` });
          }}
          className="h-10 flex-1 rounded-lg bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-600">
          
            Save
          </button>
        }
      </div>
    </aside>);

}

export function CheckoutInspectionTasksPanel({
  open,
  onClose,
  focusRoom,
  onFocusHandled
}: CheckoutInspectionTasksPanelProps) {
  const { requests, startInspection, acknowledgeRequest } = useInspections();
  const [activeRow, setActiveRow] = useState<{id: string;room: string;} | null>(null);
  const [query, setQuery] = useState('');
  const [requestor, setRequestor] = useState('All Requestors');
  const [floor, setFloor] = useState('All Floors');
  const [time, setTime] = useState('Today');
  const [statusCard, setStatusCard] = useState<string>('Requested');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setActiveRow(null);
  }, [open]);

  /** A notification opens the panel with that room's card already showing. */
  useEffect(() => {
    if (!open || !focusRoom) return;
    const match = requests.find((task) => task.rooms.includes(focusRoom));
    if (match) {
      setStatusCard('All');
      setActiveRow({ id: match.id, room: focusRoom });
    }
    onFocusHandled?.();
  }, [open, focusRoom, requests, onFocusHandled]);

  const summary = summarise(requests, 'hk');

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = requests.filter((task) => {
      const matchesTerm =
      task.rooms.join(' ').includes(term) ||
      task.guest.toLowerCase().includes(term) ||
      term === 'group' && task.rooms.length > 1;
      const matchesRequestor = requestor === 'All Requestors' || task.requestedBy === requestor;
      const matchesFloor = floor === 'All Floors' || task.floor === floor;
      const matchesCard =
      statusCard === 'All' || (statusCard === 'Findings' ? findingsOf(task) > 0 : task.status === statusCard);
      return matchesTerm && matchesRequestor && matchesFloor && matchesCard;
    });
    return expandRooms(sortForTasks(filtered));
  }, [requests, query, requestor, floor, statusCard]);

  const active = activeRow ? requests.find((task) => task.id === activeRow.id) ?? null : null;

  const actionFor = (task: InspectionRequest) => {
    if (task.status === 'Requested') return { label: 'Start', tone: 'brand' as const };
    if (task.status === 'In Processing') return { label: 'Continue', tone: 'brand' as const };
    if (task.status === 'Cancelled') return { label: '–', tone: 'muted' as const };
    return { label: 'View', tone: 'muted' as const };
  };

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed bottom-0 left-0 right-0 top-[6.5rem] z-40 xl:top-16" role="presentation">
          <motion.div
          className="absolute inset-0 bg-ink/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose} />
        

          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Checkout inspection tasks"
          className="absolute inset-2 flex flex-col overflow-hidden rounded-2xl bg-slate-50 shadow-2xl sm:inset-3"
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.99 }}
          transition={{ type: 'spring', stiffness: 360, damping: 34 }}>
          
            <header className="flex items-start gap-3 bg-white px-4 py-3 sm:px-5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand ring-1 ring-brand-100">
                <ClipboardListIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                  Checkout Inspection Tasks
                </h2>
                <p className="text-[13px] text-ink-muted sm:text-sm">
                  Room inspection requests sent by the front office
                </p>
              </div>
              <button
              type="button"
              onClick={onClose}
              aria-label="Close inspection tasks"
              className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink">
              
                <XIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </header>

            <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-3">
              <SummaryCards cards={summary} active={statusCard} onSelect={setStatusCard} />

              <div
              className={`grid min-h-0 flex-1 gap-3 ${
              active ? 'lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]' : 'grid-cols-1'}`
              }>
              
                <section className="flex min-h-0 flex-col overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                  <div className="p-3">
                    <QueueFilters
                    query={query}
                    onQueryChange={setQuery}
                    placeholder="Search room, guest..."
                    searchLabel="Search inspection tasks"
                    fields={[
                    { label: 'Floor', value: floor, options: inspectionFloors, onChange: setFloor },
                    { label: 'Requested By', value: requestor, options: requestors, onChange: setRequestor },
                    { label: 'Requested Time', value: time, options: inspectionTimes, onChange: setTime }]
                    } />
                  
                  </div>

                  <div className="scroll-hairline min-h-0 flex-1 overflow-auto">
                    <table className="w-full min-w-[40rem] border-collapse text-[13px]">
                      <thead className="sticky top-0 z-10 bg-[#eef2ff]">
                        <tr className="bg-[#eef2ff]">
                          {['Room', 'Guest', 'Status', 'Request Time', 'Waiting Time', 'Requested By', 'Action'].map(
                          (column) =>
                          <th
                            key={column}
                            scope="col"
                            className={`whitespace-nowrap border-b border-brand-100 bg-[#eef2ff] px-2 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-brand ${
                            column === 'Action' ? 'text-right' : 'text-left'}`
                            }>
                            
                                {column}
                              </th>

                        )}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map(({ key, room, request: task, isGroup }) => {
                        const isActive = activeRow?.id === task.id && activeRow.room === room;
                        const action = actionFor(task);
                        const isNew = !task.hkAcknowledged;
                        return (
                          <tr
                            key={key}
                            onClick={() => {
                              setActiveRow({ id: task.id, room });
                              acknowledgeRequest(task.id);
                            }}
                            className={`cursor-pointer border-b border-slate-100 transition-colors ${
                            isActive ?
                            'bg-brand-50/60' :
                            isNew ?
                            'bg-amber-50/50 hover:bg-amber-50' :
                            'hover:bg-slate-50'}`
                            }>
                            
                              <td className="px-2 py-2 text-[13px]">
                                <RoomCell
                                room={room}
                                request={task}
                                isGroup={isGroup}
                                highlight={isNew ? 'new' : null} />
                              
                              </td>
                              <td className="max-w-[10rem] px-2 py-2.5 text-[11px] text-ink">
                                <span className="block truncate" title={task.guest}>
                                  {task.guest}
                                </span>
                              </td>
                              <td className="px-2 py-2.5">
                                <InspectionStatusChip request={task} variant="hk" />
                              </td>
                              <td className="whitespace-nowrap px-2 py-2.5 text-[11px] tabular-nums text-ink-muted">
                                {task.requestedAt}
                              </td>
                              <td className="px-2 py-2.5 text-[11px] tabular-nums text-rose-500">
                                {task.status === 'Requested' || task.status === 'In Processing' ? '5m' : '–'}
                              </td>
                              <td className="max-w-[8rem] px-2 py-2.5 text-[11px] text-ink-muted">
                                <span className="block truncate" title={task.requestedBy}>
                                  {task.requestedBy}
                                </span>
                              </td>
                              <td className="px-2 py-2.5 text-right">
                                <button
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setActiveRow({ id: task.id, room });
                                  acknowledgeRequest(task.id);
                                  if (task.status === 'Requested') {
                                    startInspection(task.id, hkStaffList[0]);
                                    notify.success({ title: `Inspection started · Room ${room}` });
                                  }
                                }}
                                disabled={task.status === 'Cancelled'}
                                className={`rounded-md px-2 py-1 text-[12px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                                action.tone === 'brand' ?
                                'border border-brand-200 text-brand hover:bg-brand-50' :
                                'border border-slate-200 text-ink-muted hover:bg-slate-50'}`
                                }>
                                
                                  {action.label}
                                </button>
                              </td>
                            </tr>);

                      })}
                      </tbody>
                    </table>
                    {rows.length === 0 &&
                  <p className="py-10 text-center text-sm text-ink-muted">
                        No inspection tasks match these filters.
                      </p>
                  }
                  </div>

                  <p className="shrink-0 border-t border-slate-100 px-3 py-2 text-xs text-ink-muted">
                    Showing {rows.length} room(s) across {requests.length} tasks
                  </p>
                </section>

                {active && activeRow &&
              <>
                    {/* Below lg the inspection card becomes its own modal so the table keeps full width. */}
                    <div
                  className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
                  onClick={() => setActiveRow(null)}
                  role="presentation" />
                
                    <div className="fixed inset-x-4 bottom-4 top-4 z-50 mx-auto max-w-[30rem] sm:inset-x-6 lg:static lg:inset-auto lg:mx-0 lg:max-w-none lg:bottom-auto lg:top-auto lg:z-auto lg:min-h-0">
                      <InspectionCard task={active} room={activeRow.room} onClose={() => setActiveRow(null)} />
                    </div>
                  </>
              }
              </div>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}
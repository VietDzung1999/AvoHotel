import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  XIcon,
  RefreshCwIcon,
  BanIcon,
  CheckIcon,
  UsersIcon,
  AlertTriangleIcon,
  CheckCircle2Icon,
  CircleDashedIcon,
  ClipboardCheckIcon,
  InfoIcon } from
'lucide-react';
import {
  inspectionFloors,
  inspectionTimes,
  requestors,
  summarise,
  sortForQueue,
  expandRooms,
  findingsOf,
  formatStamp,
  type InspectionRequest } from
'../../data/inspections';
import { useInspections } from '../../contexts/InspectionContext';
import { InspectionStatusChip, GroupBadge, RoomCell } from '../inspections/InspectionStatusChip';
import { SummaryCards } from '../inspections/SummaryCards';
import { QueueFilters } from '../inspections/QueueFilters';
import { Checkbox } from '../Checkbox';
import { notify } from '../notify';

type CheckoutInspectionPanelProps = {
  open: boolean;
  onClose: () => void;
};

function Section({ title, children }: {title: string;children: React.ReactNode;}) {
  return (
    <div className="border-t border-slate-100 px-4 py-3">
      <h4 className="text-[11px] font-semibold uppercase tracking-wide text-ink">{title}</h4>
      {children}
    </div>);

}

export function RequestDetailCard({
  request,
  room,
  onClose,
  onRefresh,
  onCancel






}: {request: InspectionRequest;room: string;onClose: () => void;onRefresh: () => void;onCancel: () => void;}) {
  const [tab, setTab] = useState<'details' | 'timeline'>('details');
  const findings = findingsOf(request);
  /** Housekeeping submits the whole checklist at once, so results only exist once completed. */
  const hasResult = request.status === 'Completed' || request.status === 'Confirmed';

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-slate-200 lg:shadow-none">
      <div className="shrink-0 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2 px-4 py-3">
          <span className="flex shrink-0 items-center gap-1.5 rounded-lg border-2 border-brand bg-brand-50 px-2.5 py-1">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-brand">Room</span>
            <span className="text-base font-bold tabular-nums text-brand">{room}</span>
          </span>
          <GroupBadge rooms={request.rooms} />
          <button
            type="button"
            onClick={onRefresh}
            aria-label="Refresh request"
            className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
            
            <RefreshCwIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <span className="w-full shrink-0 sm:w-auto">
            <InspectionStatusChip request={request} full />
          </span>
        </div>

        <div className="mx-4 mb-3 flex flex-wrap items-center gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-ink-muted ring-1 ring-slate-200">
            {request.rooms.length > 1 ?
            <UsersIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-label="Group booking" /> :

            request.guest.
            split(' ').
            map((part) => part[0]).
            join('').
            slice(0, 2).
            toUpperCase()
            }
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{request.guest}</p>
            <p className="truncate text-xs text-ink-muted">
              {request.roomType} · {request.guests} guests
            </p>
          </div>
          <div className="shrink-0 text-right text-xs text-ink-muted">
            <p>Folio: {request.folio}</p>
            <p>Confirm ID: {request.confirmation}</p>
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

      <div className="scroll-hairline min-h-0 flex-1 overflow-y-auto">
        {tab === 'details' ?
        <>
            {request.rooms.length > 1 &&
          <Section title="Group Rooms">
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {request.rooms.map((entry) =>
              <li
                key={entry}
                className={`rounded-md px-2 py-0.5 text-[12px] font-medium tabular-nums ${
                entry === room ? 'bg-brand text-white' : 'bg-brand-50 text-brand'}`
                }>
                
                      {entry}
                    </li>
              )}
                </ul>
              </Section>
          }

            <Section title="Request Information">
              <dl className="mt-2 space-y-1.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-ink">Request Time</dt>
                  <dd className="text-right text-ink">{request.requestedAt}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink">Requested By</dt>
                  <dd className="text-right text-ink">{request.requestedBy}</dd>
                </div>
              </dl>
            </Section>

            <Section title="Inspection Information">
              <dl className="mt-2 space-y-1.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-ink">HK Staff</dt>
                  <dd className="text-right text-ink">{request.hkStaff ?? '–'}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink">Start Time</dt>
                  <dd className="text-right text-ink">{request.startTime ?? '–'}</dd>
                </div>
                {request.status === 'Cancelled' ?
              <div className="flex justify-between gap-2">
                    <dt className="text-ink">Cancelled Time</dt>
                    <dd className="text-right text-ink">{request.cancelledTime ?? '–'}</dd>
                  </div> :

              <>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink">Completed Time</dt>
                      <dd className="text-right text-ink">{request.completedTime ?? '–'}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink">Confirmed Time</dt>
                      <dd className="text-right text-ink">{request.confirmedTime ?? '–'}</dd>
                    </div>
                  </>
              }
              </dl>
            </Section>

            <Section title="Inspection Result">
              {!hasResult &&
            <p className="mt-2 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-ink-muted">
                  <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  Housekeeping submits the full checklist in one go. These are the items being inspected.
                </p>
            }
              <ul className="mt-1 divide-y divide-slate-100">
                {request.checklist.map((item) =>
              <li key={item.id} className="py-2">
                    <div className="flex items-center gap-2">
                      <span className="min-w-0 flex-1 truncate text-[13px] text-ink">{item.label}</span>
                      {hasResult ?
                  <>
                          {item.result === 'ok' &&
                    <CheckCircle2Icon
                      className="h-4 w-4 shrink-0 text-emerald-500"
                      strokeWidth={2}
                      aria-label={item.okLabel} />

                    }
                          {item.result === 'fail' &&
                    <AlertTriangleIcon
                      className="h-4 w-4 shrink-0 text-rose-500"
                      strokeWidth={2}
                      aria-label="Issue found" />

                    }
                          {item.result === null &&
                    <CircleDashedIcon
                      className="h-4 w-4 shrink-0 text-slate-300"
                      strokeWidth={1.8}
                      aria-label="Pending" />

                    }
                        </> :

                  <CircleDashedIcon
                    className="h-4 w-4 shrink-0 text-slate-300"
                    strokeWidth={1.8}
                    aria-label="Not inspected yet" />

                  }
                    </div>
                  </li>
              )}
              </ul>
              {hasResult && findings > 0 &&
            <p className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] text-rose-600">
                  {findings} finding(s) require cashier review before checkout.
                </p>
            }
            </Section>

            <Section title="HK Remark">
              <p className="mt-2 whitespace-pre-line rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-[13px] text-ink-muted">
                {request.hkRemark ?? 'No remark yet.'}
              </p>
            </Section>
          </> :

        <ol className="space-y-3 px-4 py-3">
            {request.timeline.map((entry, index) =>
          <li key={index} className="flex gap-3">
                <span className="flex flex-col items-center">
                  <span
                className={`mt-1 h-2.5 w-2.5 rounded-full ${entry.done ? 'bg-brand' : 'bg-slate-300'}`}
                aria-hidden="true" />
              
                  {index < request.timeline.length - 1 &&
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
          </ol>
        }
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-ink-muted transition-colors hover:bg-slate-50 hover:text-ink">
          
          <XIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>

        {request.status === 'Requested' &&
        <button
          type="button"
          onClick={onCancel}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-rose-200 text-[13px] font-medium text-rose-500 transition-colors hover:bg-rose-50">
          
            <BanIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            Cancel Request
          </button>
        }
        {request.status !== 'Requested' &&
        <p className="flex-1 text-center text-[12px] text-ink-muted">
            {request.status === 'In Processing' ?
          `Housekeeping inspecting${request.hkStaff ? ` · ${request.hkStaff}` : ''}` :
          request.status === 'Completed' ?
          `Inspection completed ${request.completedTime ?? ''}` :
          request.status === 'Confirmed' ?
          `Confirmed ${request.confirmedTime ?? ''}` :
          'Request cancelled'}
          </p>
        }
      </div>
    </aside>);

}

export function CheckoutInspectionPanel({ open, onClose }: CheckoutInspectionPanelProps) {
  const { requests, cancelRequest } = useInspections();
  const [selected, setSelected] = useState<string[]>([]);
  const [activeRow, setActiveRow] = useState<{id: string;room: string;} | null>(null);
  const [query, setQuery] = useState('');
  const [floor, setFloor] = useState('All Floors');
  const [requestor, setRequestor] = useState('All Requestors');
  const [time, setTime] = useState('Today');
  const [statusCard, setStatusCard] = useState<string>('Completed');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setActiveRow(null);
      setSelected([]);
    }
  }, [open]);

  const summary = summarise(requests, 'fo');

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = requests.filter((request) => {
      const matchesTerm =
      request.rooms.join(' ').includes(term) ||
      request.guest.toLowerCase().includes(term) ||
      request.requestedBy.toLowerCase().includes(term) ||
      term === 'group' && request.rooms.length > 1;
      const matchesCard =
      statusCard === 'All' || (
      statusCard === 'Findings' ? findingsOf(request) > 0 : request.status === statusCard);
      const matchesFloor = floor === 'All Floors' || request.floor === floor;
      const matchesRequestor = requestor === 'All Requestors' || request.requestedBy === requestor;
      return matchesTerm && matchesCard && matchesFloor && matchesRequestor;
    });
    return expandRooms(sortForQueue(filtered));
  }, [requests, query, statusCard, floor, requestor]);

  const active = activeRow ? requests.find((request) => request.id === activeRow.id) ?? null : null;
  const cancellable = selected.filter(
    (id) => requests.find((request) => request.id === id)?.status === 'Requested'
  );

  const toggle = (id: string) =>
  setSelected((prev) => prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]);

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed bottom-0 left-0 right-0 top-[6.5rem] z-40 flex justify-end xl:top-16" role="presentation">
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
          aria-label="Checkout inspection queue"
          className="relative flex h-full w-full flex-col bg-slate-50 shadow-2xl md:w-[92%] lg:w-2/3"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 340, damping: 36 }}>
          
            <header className="flex items-start gap-3 bg-white px-4 py-3 sm:px-5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand ring-1 ring-brand-100">
                <ClipboardCheckIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                  Checkout Inspection Queue
                </h2>
                <p className="mt-0.5 text-[13px] text-ink-muted sm:text-sm">
                  Track room and group inspection requests sent to housekeeping
                </p>
              </div>
            </header>

            <div className="flex min-h-0 flex-1 flex-col gap-2.5 px-3 py-3 sm:px-5">
              <SummaryCards cards={summary} active={statusCard} onSelect={setStatusCard} />

              <div className="shrink-0 rounded-xl bg-white p-2.5 ring-1 ring-slate-200">
                <QueueFilters
                query={query}
                onQueryChange={setQuery}
                placeholder="Search room, guest, requestor or “group”..."
                searchLabel="Search inspection requests"
                fields={[
                { label: 'Floor', value: floor, options: inspectionFloors, onChange: setFloor },
                { label: 'Requested By', value: requestor, options: requestors, onChange: setRequestor },
                { label: 'Request Time', value: time, options: inspectionTimes, onChange: setTime }]
                } />
              
              </div>

              <div
              className={`grid min-h-0 flex-1 gap-3 ${
              active ? 'lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]' : 'grid-cols-1'}`
              }>
              
                <section className="flex min-h-0 flex-col overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                  <div className="scroll-hairline min-h-0 flex-1 overflow-auto">
                    <table className="w-full min-w-[38rem] border-collapse text-[13px]">
                      <thead className="sticky top-0 z-10 bg-[#eef2ff]">
                        <tr className="bg-[#eef2ff]">
                          <th scope="col" className="w-10 bg-[#eef2ff] px-3 py-2.5">
                            <span className="sr-only">Select</span>
                          </th>
                          {['Room', 'Guest', 'Status', 'Waiting', 'Requested By', 'Request Time'].map((column) =>
                        <th
                          key={column}
                          scope="col"
                          className="whitespace-nowrap border-b border-brand-100 bg-[#eef2ff] px-2 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wide text-brand">
                          
                              {column}
                            </th>
                        )}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map(({ key, room, request, isGroup }) => {
                        const checked = selected.includes(request.id);
                        const isActive = activeRow?.id === request.id && activeRow.room === room;
                        const needsReview = request.status === 'Completed';
                        const closed = request.status === 'Cancelled';
                        const selectable = request.status === 'Requested';
                        return (
                          <tr
                            key={key}
                            onClick={() => setActiveRow({ id: request.id, room })}
                            className={`cursor-pointer border-b border-slate-100 transition-colors ${
                            isActive ?
                            'bg-brand-50/60' :
                            needsReview ?
                            'bg-emerald-50/50 hover:bg-emerald-50' :
                            closed ?
                            'text-ink-muted hover:bg-slate-50' :
                            'hover:bg-slate-50'}`
                            }>
                            
                              <td className="px-3 py-2.5">
                                <Checkbox
                                checked={checked}
                                disabled={!selectable}
                                label={`Select request for room ${room}`}
                                onChange={() => toggle(request.id)}
                                onClick={(event) => event.stopPropagation()} />
                              
                              </td>
                              <td className="px-2 py-2 text-[13px]">
                                <RoomCell
                                room={room}
                                request={request}
                                isGroup={isGroup}
                                highlight={needsReview ? 'result' : null} />
                              
                              </td>
                              <td className="max-w-[10rem] px-2 py-2.5 text-[11px] text-ink">
                                <span className="block truncate" title={request.guest}>
                                  {request.guest}
                                </span>
                              </td>
                              <td className="px-2 py-2.5">
                                <InspectionStatusChip request={request} />
                              </td>
                              <td className="px-2 py-2.5 text-[11px] tabular-nums text-amber-600">
                                {request.status === 'Requested' || request.status === 'In Processing' ? '5m' : '–'}
                              </td>
                              <td className="max-w-[8rem] px-2 py-2.5 text-[11px] text-ink-muted">
                                <span className="block truncate" title={request.requestedBy}>
                                  {request.requestedBy}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-2 py-2.5 text-[11px] tabular-nums text-ink-muted">
                                {request.requestTime}
                              </td>
                            </tr>);

                      })}
                      </tbody>
                    </table>
                    {rows.length === 0 &&
                  <p className="py-10 text-center text-sm text-ink-muted">No requests match these filters.</p>
                  }
                  </div>

                  <p className="shrink-0 border-t border-slate-100 px-3 py-2 text-xs text-ink-muted">
                    Showing {rows.length} room(s) across {requests.length} requests
                  </p>
                </section>

                {active && activeRow &&
              <>
                    {/* Below lg the detail card becomes its own modal so it never squeezes the table. */}
                    <div
                  className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
                  onClick={() => setActiveRow(null)}
                  role="presentation" />
                
                    <div className="fixed inset-x-4 bottom-4 top-4 z-50 mx-auto max-w-[30rem] sm:inset-x-6 lg:static lg:inset-auto lg:mx-0 lg:max-w-none lg:bottom-auto lg:top-auto lg:z-auto lg:min-h-0">
                      <RequestDetailCard
                    request={active}
                    room={activeRow.room}
                    onClose={() => setActiveRow(null)}
                    onRefresh={() => notify.success({ title: `Room ${activeRow.room} refreshed` })}
                    onCancel={() => {
                      cancelRequest(active.id);
                      notify.error({ title: `Request cancelled · Room ${activeRow.room}` });
                    }} />
                  
                    </div>
                  </>
              }
              </div>
            </div>

            <footer className="flex shrink-0 flex-wrap items-center gap-2 border-t border-slate-200 bg-white px-3 py-3 sm:px-5">
              <button
              type="button"
              onClick={onClose}
              aria-label="Close inspection queue"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-ink-muted transition-colors hover:bg-slate-50 hover:text-ink">
              
                <XIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
              <span className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[13px] text-ink-muted">
                <CheckIcon className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                {selected.length} selected
              </span>
              <button
              type="button"
              disabled={cancellable.length === 0}
              onClick={() => {
                cancellable.forEach(cancelRequest);
                notify.error({
                  title: 'Requests cancelled',
                  description: `${cancellable.length} request(s) withdrawn.`
                });
                setSelected([]);
              }}
              className="flex items-center gap-2 rounded-lg border border-rose-200 px-4 py-2 text-[13px] font-medium text-rose-500 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40">
              
                <BanIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                Cancel Request
              </button>
            </footer>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}
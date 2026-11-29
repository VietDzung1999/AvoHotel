import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRightIcon,
  SplitIcon,
  BanIcon,
  RefreshCwIcon,
  PlusIcon,
  WalletIcon,
  RefreshCcwIcon,
  PrinterIcon,
  CreditCardIcon,
  LogOutIcon,
  ClipboardCheckIcon,
  DoorClosedIcon,
  ArrowLeftIcon } from
'lucide-react';
import { RoomPicker } from '../components/cashier/RoomPicker';
import { GuestInformation } from '../components/cashier/GuestInformation';
import { FolioTable } from '../components/cashier/FolioTable';
import { CheckoutInspectionPanel, RequestDetailCard } from '../components/cashier/CheckoutInspectionPanel';
import { BookingGroupPanel } from '../components/cashier/BookingGroupPanel';
import { RequestCheckoutControl } from '../components/cashier/RequestCheckoutControl';
import { InspectionNotifications } from '../components/inspections/InspectionNotifications';
import { cashierRooms, cashierTotalRooms } from '../data/cashier';
import { useInspections } from '../contexts/InspectionContext';
import { notify } from '../components/notify';

export function CashierCenterPage() {
  const { requestFor, groupRequestFor, createRequest, cancelRequest, foNotices, focusRoom, clearFocusRoom } =
  useInspections();
  const [query, setQuery] = useState('');
  const [floor, setFloor] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [noPost, setNoPost] = useState(false);
  const [showAllBalances, setShowAllBalances] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
  const [queueOpen, setQueueOpen] = useState(false);
  const [requestPopupOpen, setRequestPopupOpen] = useState(false);
  const [highlightRoom, setHighlightRoom] = useState<string | null>(null);

  const term = query.trim().toLowerCase();

  const rooms = useMemo(
    () =>
    cashierRooms.filter((room) => {
      if (floor !== 'All' && room.floor !== floor) return false;
      if (!term) return true;
      if (term === 'group') return Boolean(room.groupId);
      // "REQ" surfaces group bookings that have not been sent to housekeeping yet.
      if (term === 'req') return Boolean(room.groupId) && !groupRequestFor(room.groupName);
      return (
        room.number.includes(term) ||
        room.guest.toLowerCase().includes(term) ||
        (room.groupName ?? '').toLowerCase().includes(term));

    }),
    [term, floor, groupRequestFor]
  );

  const room = cashierRooms.find((entry) => entry.number === selectedRoom) ?? null;
  const activeRequest = room ? requestFor(room.number) : undefined;
  const hasLiveRequest =
  !!activeRequest && activeRequest.status !== 'Cancelled' && activeRequest.status !== 'Confirmed';

  /** Groups shown at the bottom of the rail: from the search results, or from the selected room. */
  const railGroups = useMemo(() => {
    const source = term === 'req' || term === 'group' ? rooms : room ? [room] : [];
    const seen = new Map<string, string>();
    source.forEach((entry) => {
      if (entry.groupId && entry.groupName && !seen.has(entry.groupId)) {
        seen.set(entry.groupId, entry.groupName);
      }
    });
    return Array.from(seen, ([id, name]) => ({ id, name })).slice(0, 3);
  }, [term, rooms, room]);
  const transactions = room?.transactions ?? [];
  const hasSelection = selectedTransactions.length > 0;
  const totalDebit = transactions.reduce((sum, tx) => sum + (tx.debit ?? 0), 0);
  const totalCredit = transactions.reduce((sum, tx) => sum + (tx.credit ?? 0), 0);

  const selectRoom = (number: string) => {
    setSelectedRoom(number);
    setSelectedTransactions([]);
    setRequestPopupOpen(false);
  };

  /** A notification jump focuses the room in the rail and opens its folio. */
  useEffect(() => {
    if (!focusRoom) return;
    setFloor('All');
    setQuery('');
    selectRoom(focusRoom);
    setHighlightRoom(focusRoom);
    clearFocusRoom();
    const timer = window.setTimeout(() => setHighlightRoom(null), 2600);
    return () => window.clearTimeout(timer);
  }, [focusRoom, clearFocusRoom]);

  const toolbar = [
  { label: 'Move Trans', icon: ArrowLeftRightIcon, disabled: !hasSelection },
  { label: 'Split Trans', icon: SplitIcon, disabled: !hasSelection },
  { label: 'Void Trans', icon: BanIcon, disabled: !hasSelection, danger: true },
  { label: 'Refresh', icon: RefreshCwIcon, disabled: false }];


  const footerActions = [
  { label: 'Post Trans', icon: PlusIcon, disabled: false },
  { label: 'Advance', icon: WalletIcon, disabled: false },
  { label: 'Sync Bill', icon: RefreshCcwIcon, disabled: false },
  { label: 'Print & Sign', icon: PrinterIcon, disabled: false },
  { label: 'Payment', icon: CreditCardIcon, disabled: false },
  { label: 'Check-Out', icon: LogOutIcon, disabled: true }];


  const headerFields = room ?
  [
  { label: 'Room', value: room.number, accent: true },
  { label: 'Arrival', value: room.arrival },
  { label: 'Departure', value: room.departure },
  { label: 'Folio', value: room.folio },
  { label: 'Confirmation', value: room.confirmation }] :

  [];

  return (
    <main className="relative flex h-full w-full flex-col bg-slate-50">
      {!queueOpen &&
      <InspectionNotifications
        notices={foNotices}
        onOpen={() => setQueueOpen(true)}
        onOpenRoom={(room) => {
          selectRoom(room);
          setHighlightRoom(room);
          setFloor('All');
          setQuery('');
          window.setTimeout(() => setHighlightRoom(null), 2600);
        }} />

      }
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <aside
          aria-label="Room selection"
          className={`min-h-0 flex-1 flex-col bg-white lg:flex lg:h-full lg:w-[21rem] lg:flex-none lg:border-r lg:border-slate-200 xl:w-[24rem] 2xl:w-[32rem] ${
          room ? 'hidden lg:flex' : 'flex'}`
          }>
          
        <div className="flex min-h-0 flex-1 flex-col">
          <RoomPicker
              rooms={rooms}
              query={query}
              floor={floor}
              selected={selectedRoom}
              focused={highlightRoom}
              totalRooms={cashierTotalRooms}
              noticeCount={foNotices.length}
              onQueryChange={setQuery}
              onFloorChange={setFloor}
              onSelect={selectRoom}
              onOpenInspectionQueue={() => setQueueOpen(true)} />
            
        </div>
        {railGroups.map((group) =>
          <BookingGroupPanel
            key={group.id}
            groupId={group.id}
            groupName={group.name}
            selectedRoom={selectedRoom}
            onSelectRoom={selectRoom} />

          )}
        <GuestInformation room={room} />
      </aside>

      {/* Below lg the folio takes over the page instead of floating above the rail. */}
      <section
          aria-label="Folio"
          className={`relative min-h-0 min-w-0 flex-col overflow-hidden bg-white lg:flex lg:flex-1 ${
          room ? 'flex flex-1' : 'hidden lg:flex'}`
          }>
          
        {!room ?
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand ring-1 ring-brand-100">
              <DoorClosedIcon className="h-7 w-7" strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">No room selected</h2>
            <p className="mt-1 max-w-sm text-sm text-ink-muted">
              Pick a room from the floor map to open its folio, review transactions, and take payment.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => selectRoom(rooms[0]?.number ?? cashierRooms[0].number)}
                className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-600">
                
                Open first in-house room
              </button>
              <button
                type="button"
                onClick={() => setQueueOpen(true)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-slate-50">
                
                <ClipboardCheckIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                Checkout Inspection Queue
              </button>
            </div>
          </div> :

          <>
            <header className="shrink-0 border-b border-slate-200 px-4 py-2 lg:flex lg:flex-wrap lg:items-center lg:gap-x-8 lg:gap-y-2 lg:py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  aria-label="Back to room list"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-ink-muted transition-colors hover:bg-slate-50 hover:text-ink lg:hidden">
                  
                  <ArrowLeftIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-ink">Room {room.number}</p>
                  <p className="truncate text-[13px] text-ink-muted">{room.guest}</p>
                  <span className="mt-0.5 inline-flex rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                    {room.status}
                  </span>
                </div>
              </div>
              <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:mt-0 lg:flex lg:flex-wrap lg:items-center lg:gap-x-8">
                {headerFields.map((field) =>
                <div key={field.label} className="min-w-0">
                    <dt className="truncate text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                      {field.label}
                    </dt>
                    <dd className={`truncate text-sm font-semibold ${field.accent ? 'text-amber-600' : 'text-ink'}`}>
                      {field.value}
                    </dd>
                  </div>
                )}
              </dl>
              <div className="mt-2 flex flex-wrap items-center justify-end gap-2 lg:ml-auto lg:mt-0">
                {hasLiveRequest &&
                <button
                  type="button"
                  onClick={() => setRequestPopupOpen(true)}
                  title="View Request"
                  className="flex h-8 items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-2.5 text-[12px] font-medium text-brand transition-colors hover:bg-brand-100">
                  
                    <ClipboardCheckIcon className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <span className="hidden sm:inline">View Request</span>
                  </button>
                }
                <RequestCheckoutControl
                  request={requestFor(room.number)}
                  onRequest={() => {
                    createRequest({
                      room: room.number,
                      guest: room.guest,
                      roomType: room.roomType,
                      folio: room.folio,
                      confirmation: room.confirmation,
                      guests: room.guests.length,
                      floor: room.floor
                    });
                    notify.success({
                      title: 'Checkout inspection requested',
                      description: `Room ${room.number} sent to housekeeping.`
                    });
                  }}
                  onCancel={(id) => {
                    cancelRequest(id);
                    notify.error({ title: `Request cancelled · Room ${room.number}` });
                  }} />
                
              <button
                  type="button"
                  role="switch"
                  aria-checked={noPost}
                  onClick={() => setNoPost((value) => !value)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  noPost ?
                  'border-rose-200 bg-rose-50 text-rose-600' :
                  'border-slate-200 text-ink-muted hover:bg-slate-50'}`
                  }>
                  
                <BanIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                No Post
                <span
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    noPost ? 'bg-rose-500' : 'bg-slate-300'}`
                    }>
                    
                  <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                      noPost ? 'translate-x-[1.15rem]' : 'translate-x-1'}`
                      } />
                    
                </span>
              </button>
              </div>
            </header>

            <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-100 px-4 py-2">
              {toolbar.map(({ label, icon: Icon, disabled, danger }) =>
              <button
                key={label}
                type="button"
                disabled={disabled}
                onClick={() =>
                notify.success({
                  title: `${label} applied`,
                  description: `${selectedTransactions.length} transaction(s).`
                })
                }
                title={label}
                aria-label={label}
                className={`flex items-center justify-center gap-2 rounded-lg border px-2 py-1.5 text-[13px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 md:px-3 ${
                danger ?
                'border-rose-200 text-rose-500 hover:bg-rose-50' :
                'border-slate-200 text-ink hover:bg-slate-50'}`
                }>
                
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span className="hidden md:inline">{label}</span>
                </button>
              )}

              <div className="ml-auto flex items-center gap-2">
                <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-[13px] font-medium text-brand">
                  A ({transactions.length})
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showAllBalances}
                  onClick={() => setShowAllBalances((value) => !value)}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:bg-slate-50">
                  
                  Show all Balances
                  <span className={`text-[11px] font-semibold ${showAllBalances ? 'text-brand' : 'text-ink-faint'}`}>
                    {showAllBalances ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            </div>

            <FolioTable
              transactions={transactions}
              selected={selectedTransactions}
              onToggle={(id) =>
              setSelectedTransactions((prev) =>
              prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
              )
              }
              onToggleAll={() =>
              setSelectedTransactions((prev) =>
              prev.length === transactions.length ? [] : transactions.map((tx) => tx.id)
              )
              } />
            

            <footer className="flex shrink-0 flex-wrap items-center gap-2 border-t border-slate-200 bg-white px-4 py-2 lg:py-3">
              {footerActions.map(({ label, icon: Icon, disabled }) =>
              <button
                key={label}
                type="button"
                disabled={disabled}
                onClick={() =>
                notify.success({ title: label, description: `Room ${room.number} · folio ${room.folio}` })
                }
                title={label}
                aria-label={label}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-2 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 md:px-3">
                
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span className="hidden md:inline">{label}</span>
                </button>
              )}

              <dl className="ml-auto flex items-center gap-6">
                <div className="text-right">
                  <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Total Debit</dt>
                  <dd className="text-sm font-semibold tabular-nums text-amber-600">
                    {totalDebit.toLocaleString('en-US')}
                  </dd>
                </div>
                <div className="text-right">
                  <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Total Credit</dt>
                  <dd className="text-sm font-semibold tabular-nums text-brand">
                    {totalCredit.toLocaleString('en-US')}
                  </dd>
                </div>
                <div className="text-right">
                  <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Credit Balance</dt>
                  <dd className="text-sm font-semibold tabular-nums text-emerald-600">
                    {(totalCredit - totalDebit).toLocaleString('en-US')}
                  </dd>
                </div>
              </dl>
            </footer>

            {/* Quick look at the live request, floating over the folio. */}
            <AnimatePresence>
              {requestPopupOpen && activeRequest && hasLiveRequest &&
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-x-3 bottom-3 top-3 z-30 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-16 sm:w-[min(24rem,calc(100%-2rem))]">
                
                  <RequestDetailCard
                  request={activeRequest}
                  room={room.number}
                  onClose={() => setRequestPopupOpen(false)}
                  onRefresh={() => notify.success({ title: `Room ${room.number} refreshed` })}
                  onCancel={() => {
                    cancelRequest(activeRequest.id);
                    setRequestPopupOpen(false);
                    notify.error({ title: `Request cancelled · Room ${room.number}` });
                  }} />
                
                </motion.div>
              }
            </AnimatePresence>
          </>
          }
      </section>

      </div>
      <CheckoutInspectionPanel open={queueOpen} onClose={() => setQueueOpen(false)} />
    </main>);

}
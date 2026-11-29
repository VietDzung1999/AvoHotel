import React, { useEffect, useMemo, useState } from 'react';
import {
  BanIcon,
  CakeIcon,
  CalendarCheckIcon,
  CheckIcon,
  CircleXIcon,
  MailIcon,
  UserSquareIcon,
  CrownIcon,
  DoorOpenIcon,
  LayersIcon,
  LayoutGridIcon,
  LogInIcon,
  LogOutIcon,
  PersonStandingIcon,
  PlusIcon,
  ListIcon,
  SearchIcon,
  XIcon } from
'lucide-react';
import { hkStateStyles, occupancyStyles, type HkState } from '../data/worksheet';
import { AnimatePresence } from 'framer-motion';
import { buildRoomMapDetail, mapRooms, roomMapFloors, statusStyles, type MapRoom } from '../data/roomMap';
import { BookingDetailPanel } from '../components/reservation/BookingDetailPanel';
import { ConfidentialIcon, RoomMapTile } from '../components/roomMap/RoomMapTile';
import { RoomMapCard } from '../components/roomMap/RoomMapCard';
import { RoomSummaryRail, type RailGroup } from '../components/roomMap/RoomSummaryRail';
import { SpecialServiceIcon } from '../components/roomMap/SpecialServiceIcon';
import { useKeyboardShortcuts } from '../contexts/KeyboardShortcutsContext';
import { NewReservationModal } from '../components/newReservation/NewReservationModal';

type RoomMapPageProps = {
  onNewReservation?: () => void;
};

type ViewMode = 'tile' | 'card';

const hkStates: HkState[] = ['Inspected', 'Clean', 'Dirty', 'TouchUp'];

const filterFns: Record<string, (room: MapRoom) => boolean> = {
  all: () => true,
  Inspected: (room) => room.hkState === 'Inspected',
  Clean: (room) => room.hkState === 'Clean',
  Dirty: (room) => room.hkState === 'Dirty',
  TouchUp: (room) => room.hkState === 'TouchUp',
  ooo: (room) => room.status === 'Out of Order',
  ooi: (room) => room.status === 'Out of Inventory',
  reservation: (room) => room.status === 'Reservation',
  vacant: (room) => room.status === 'Vacant',
  occ: (room) => room.status === 'In House' || room.status === 'Due Out',
  messages: (room) => room.messages > 0,
  arrivals: (room) => room.status === 'Expected Arrival',
  inhouse: (room) => room.status === 'In House',
  dueout: (room) => room.status === 'Due Out',
  special: (room) => room.specialRequest,
  vip: (room) => room.vip,
  birthday: (room) => room.birthday,
  confidential: (room) => room.confidential
};

/** Front Office room map: floor tabs, a filterable room grid and a summary rail. */
export function RoomMapPage({ onNewReservation }: RoomMapPageProps) {
  const [floor, setFloor] = useState('All');
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState<ViewMode>('tile');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [railExpanded, setRailExpanded] = useState(true);
  const [selected, setSelected] = useState<MapRoom | null>(null);
  const [newReservationOpen, setNewReservationOpen] = useState(false);

  const handleOpenNewReservation = () => {
    setNewReservationOpen(true);
  };

  const { registerPageShortcuts } = useKeyboardShortcuts();

  useEffect(() => {
    return registerPageShortcuts('room-map', {
      onNewBooking: handleOpenNewReservation,
      onToggleRoomStatusPanel: () => setRailExpanded((prev) => !prev),
      onOpenAdvancedFilter: () => {
        setSearchOpen((prev) => !prev);
      }
    });
  }, [registerPageShortcuts]);

  const floorRooms = useMemo(
    () => floor === 'All' ? mapRooms : mapRooms.filter((room) => room.floor === floor),
    [floor]
  );

  const count = (key: string) => floorRooms.filter(filterFns[key]).length;

  const railGroups: RailGroup[] = [
  {
    title: 'Room status',
    items: [
    { key: 'all', label: 'All status', count: floorRooms.length, icon: <LayersIcon className="h-4 w-4 text-brand" /> },
    ...hkStates.map((state) => ({
      key: state,
      label: state,
      count: count(state),
      icon:
      <span className={`flex h-4 w-4 items-center justify-center rounded-full ${hkStateStyles[state].dot}`}>
              <CheckIcon className="h-2.5 w-2.5 text-white" strokeWidth={3.5} />
            </span>

    })),
    { key: 'ooo', label: 'OOO', count: count('ooo'), icon: <BanIcon className={`h-4 w-4 ${statusStyles['Out of Order'].text}`} /> },
    { key: 'ooi', label: 'OOI', count: count('ooi'), icon: <CircleXIcon className={`h-4 w-4 ${statusStyles['Out of Inventory'].text}`} /> },
    { key: 'occ', label: 'OCC', count: count('occ'), icon: <PersonStandingIcon className={`h-4 w-4 ${occupancyStyles.Occupied.text}`} /> },
    { key: 'vacant', label: 'Vacant', count: count('vacant'), icon: <DoorOpenIcon className={`h-4 w-4 ${statusStyles.Vacant.text}`} /> }]

  },
  {
    title: 'Guest status',
    items: [
    { key: 'reservation', label: 'Reservation', count: count('reservation'), icon: <CalendarCheckIcon className={`h-4 w-4 ${statusStyles.Reservation.text}`} /> },
    { key: 'arrivals', label: 'Arriving', count: count('arrivals'), icon: <LogInIcon className={`h-4 w-4 ${statusStyles['Expected Arrival'].text}`} /> },
    { key: 'inhouse', label: 'In House', count: count('inhouse'), icon: <UserSquareIcon className={`h-4 w-4 ${statusStyles['In House'].text}`} /> },
    { key: 'dueout', label: 'Due Out', count: count('dueout'), icon: <LogOutIcon className={`h-4 w-4 ${statusStyles['Due Out'].text}`} /> }]

  },
  {
    title: 'Front Office status',
    items: [
    { key: 'messages', label: 'Message', count: count('messages'), icon: <MailIcon className="h-4 w-4 text-brand" /> },
    { key: 'special', label: 'Special Services', count: count('special'), icon: <SpecialServiceIcon /> },
    { key: 'vip', label: 'VIP', count: count('vip'), icon: <CrownIcon className="h-4 w-4 text-amber-500" /> },
    { key: 'birthday', label: 'Birthday today', count: count('birthday'), icon: <CakeIcon className="h-4 w-4 text-pink-500" /> },
    { key: 'confidential', label: 'Confidential', count: count('confidential'), icon: <ConfidentialIcon className="h-4 w-4" /> }]

  }];

  const railItems = railGroups.flatMap((group) => group.items);

  const visibleRooms = useMemo(() => {
    const term = query.trim().toLowerCase();
    return floorRooms.filter(
      (room) =>
      filterFns[filter](room) && (
      !term ||
      room.number.includes(term) ||
      room.guest?.toLowerCase().includes(term) ||
      room.confirmNo?.includes(term))
    );
  }, [floorRooms, filter, query]);

  const activeFilterLabel = railItems.find((item) => item.key === filter)?.label;

  return (
    <main className="flex h-full w-full min-h-0 bg-slate-100">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="shrink-0 border-b border-slate-200 bg-white px-3 pt-2.5 sm:px-4">
          <div className="flex items-center gap-2">
            <div className="mr-auto min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-ink sm:text-xl">Room Map</h1>
              <p className="hidden truncate text-[12px] text-ink-muted sm:block">Room locations and live statuses</p>
            </div>

            {searchOpen ?
            <div className="relative w-40 sm:w-60">
                <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                <input
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onBlur={() => !query && setSearchOpen(false)}
                placeholder="Room, guest, confirm no."
                aria-label="Search rooms"
                className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
              
                <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
                aria-label="Close search"
                className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-faint hover:bg-slate-100 hover:text-ink">
                
                  <XIcon className="h-3.5 w-3.5" />
                </button>
              </div> :

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search rooms"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:text-brand">
              
                <SearchIcon className="h-4 w-4" />
              </button>
            }

            <div className="flex h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white p-0.5">
              {(
              [
              { key: 'tile', Icon: LayoutGridIcon, label: 'Tile view' },
              { key: 'card', Icon: ListIcon, label: 'Card view' }] as
              const).
              map((option) =>
              <button
                key={option.key}
                type="button"
                onClick={() => setView(option.key)}
                aria-pressed={view === option.key}
                aria-label={option.label}
                title={option.label}
                className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                view === option.key ? 'bg-brand-50 text-brand' : 'text-ink-faint hover:text-ink'}`
                }>
                
                  <option.Icon className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleOpenNewReservation}
              aria-label="New reservation"
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-brand px-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600 sm:px-3.5">
              
              <PlusIcon className="h-4 w-4" />
              <span className="hidden sm:inline">New Reservation</span>
            </button>
          </div>

          <nav aria-label="Floors" className="scroll-thin -mb-px mt-2 flex gap-1 overflow-x-auto">
            {['All', ...roomMapFloors].map((entry) => {
              const active = floor === entry;
              return (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setFloor(entry)}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap border-b-2 px-3 pb-2 pt-1 text-[13px] font-semibold transition-colors ${
                  active ? 'border-brand text-brand' : 'border-transparent text-ink-muted hover:text-ink'}`
                  }>
                  
                  {entry}
                </button>);

            })}
          </nav>
        </div>

        {/* Summary chips replace the rail below laptop width */}
        <div className="scroll-thin flex shrink-0 gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-3 py-1.5 lg:hidden">
          {railItems.map((item) =>
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(filter === item.key ? 'all' : item.key)}
            aria-pressed={filter === item.key}
            title={item.label}
            className={`flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2 transition-colors ${
            filter === item.key ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white'}`
            }>
            
              {item.icon}
              <span className="text-[12.5px] font-bold tabular-nums text-ink">{item.count}</span>
            </button>
          )}
        </div>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4">
          <div className="mb-2 flex items-center gap-3 text-[11.5px] text-ink-muted">
            <span className="tabular-nums">
              <span className="font-semibold text-ink">{visibleRooms.length}</span> rooms
            </span>
            {filter !== 'all' &&
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="flex items-center gap-1 font-semibold text-brand hover:underline">
              
                <XIcon className="h-3 w-3" />
                {activeFilterLabel}
              </button>
            }
            <span className="ml-auto hidden items-center gap-3 sm:flex">
              {hkStates.map((state) =>
              <span key={state} className="flex items-center gap-1">
                  <span className={`h-2.5 w-2.5 rounded-full ${hkStateStyles[state].dot}`} />
                  {state}
                </span>
              )}
            </span>
          </div>

          {visibleRooms.length === 0 ?
          <p className="rounded-xl border border-slate-200 bg-white px-4 py-10 text-center text-[13px] text-ink-muted">
              No room matches this floor, filter or search.
            </p> :
          view === 'tile' ?
          <ul
            className={`grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 ${
            railExpanded ? 'lg:grid-cols-5 xl:grid-cols-7' : 'lg:grid-cols-6 xl:grid-cols-8'}`
            }>
            
              {visibleRooms.map((room) =>
            <RoomMapTile
              key={room.number}
              room={room}
              selected={selected?.number === room.number}
              onSelect={setSelected} />

            )}
            </ul> :

          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {visibleRooms.map((room) =>
            <RoomMapCard
              key={room.number}
              room={room}
              selected={selected?.number === room.number}
              onSelect={setSelected} />

            )}
            </ul>
          }
        </div>
      </div>

      <AnimatePresence>
        {selected &&
        <BookingDetailPanel
          key={selected.number}
          detail={buildRoomMapDetail(selected)}
          onClose={() => setSelected(null)} />

        }
      </AnimatePresence>

      <RoomSummaryRail
        groups={railGroups}
        active={filter}
        expanded={railExpanded}
        onToggleExpanded={() => setRailExpanded((value) => !value)}
        onSelect={(key) => setFilter(filter === key ? 'all' : key)} />

      <AnimatePresence>
        {newReservationOpen && (
          <NewReservationModal
            isOpen={newReservationOpen}
            onClose={() => setNewReservationOpen(false)}
          />
        )}
      </AnimatePresence>
      
    </main>);

}
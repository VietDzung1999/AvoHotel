import React, { useMemo, useState } from 'react';
import {
  SearchIcon,
  XIcon,
  CakeIcon,
  ChevronLeftIcon,
  TriangleAlertIcon,
  LayoutGridIcon,
  ListIcon,
  DoorOpenIcon } from
'lucide-react';
import {
  discrepancyStyles,
  guestDisplayName,
  guestStatusStyles,
  hkStateStyles,
  worksheetBuildings,
  roomHasBirthday,
  type HkState,
  type WorksheetRoom } from
'../../data/worksheet';
import { RoomTile } from './RoomTile';
import { ConfidentialBadge, ConfidentialGuestName } from '../ConfidentialBadge';
import { CleaningIcon, OccupancyStatus } from './statusIcons';
import { HkRatioBar } from './HkRatioBar';

type Filter = 'All' | HkState | 'Arrivals' | 'Departures' | 'Servicing' | 'Discrepancy';
type ViewMode = 'grid' | 'list';

const hkStates: HkState[] = ['Inspected', 'Clean', 'Dirty', 'TouchUp'];

const matchesFilter = (room: WorksheetRoom, filter: Filter) => {
  if (filter === 'All') return true;
  if (filter === 'Arrivals') return room.occupancy === 'Expected Arrival';
  if (filter === 'Departures') return room.occupancy === 'Expected Departure';
  if (filter === 'Servicing') return room.cleaning;
  if (filter === 'Discrepancy') return Boolean(room.discrepancy);
  return room.hkState === filter;
};

type RoomListScreenProps = {
  rooms: WorksheetRoom[];
  building: string;
  floor: string | null;
  selected: string | null;
  onBack: () => void;
  onSelectRoom: (number: string) => void;
};

/** Step 2 of the worksheet: the rooms on the chosen location. */
export function RoomListScreen({ rooms, building, floor, selected, onBack, onSelectRoom }: RoomListScreenProps) {
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<ViewMode>('grid');
  const [searchOpen, setSearchOpen] = useState(false);

  const locationRooms = useMemo(
    () => rooms.filter((room) => room.building === building && (floor === null || room.floor === floor)),
    [rooms, building, floor]
  );

  const visibleRooms = useMemo(() => {
    const term = query.trim().toLowerCase();
    return locationRooms.filter((room) => {
      if (!matchesFilter(room, filter)) return false;
      if (!term) return true;
      return (
        room.number.toLowerCase().includes(term) ||
        room.guests.some((guest) => guest.name.toLowerCase().includes(term)));

    });
  }, [locationRooms, filter, query]);

  const counts = useMemo(() => {
    const base = {
      All: locationRooms.length,
      Inspected: 0,
      Clean: 0,
      Dirty: 0,
      TouchUp: 0,
      Arrivals: 0,
      Departures: 0,
      Servicing: 0,
      Discrepancy: 0,
      Sleep: 0,
      Keep: 0
    };
    locationRooms.forEach((room) => {
      base[room.hkState] += 1;
      if (room.occupancy === 'Expected Arrival') base.Arrivals += 1;
      if (room.occupancy === 'Expected Departure') base.Departures += 1;
      if (room.cleaning) base.Servicing += 1;
      if (room.discrepancy) {
        base.Discrepancy += 1;
        base[room.discrepancy] += 1;
      }
    });
    return base;
  }, [locationRooms]);

  const groups = useMemo(() => {
    if (floor !== null) return [{ floor, rooms: visibleRooms }];
    const floors = worksheetBuildings.find((entry) => entry.name === building)?.floors ?? [];
    return floors.
    map((entry) => ({ floor: entry, rooms: visibleRooms.filter((room) => room.floor === entry) })).
    filter((group) => group.rooms.length > 0);
  }, [building, floor, visibleRooms]);

  const toggle = (next: Filter) => setFilter((current) => current === next ? 'All' : next);

  // Ratio bar always reflects the whole floor, not the current filter.
  const floorCounts = (floorName: string): Record<HkState, number> => {
    const counts: Record<HkState, number> = { Inspected: 0, Clean: 0, Dirty: 0, TouchUp: 0 };
    locationRooms.forEach((room) => {
      if (room.floor === floorName) counts[room.hkState] += 1;
    });
    return counts;
  };

  const searchField =
  <div className="relative min-w-0 flex-1">
      <SearchIcon
      className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
      aria-hidden="true" />
    
      <input
      type="search"
      value={query}
      autoFocus={searchOpen}
      onChange={(event) => setQuery(event.target.value)}
      onBlur={() => {
        if (!query) setSearchOpen(false);
      }}
      placeholder="Room or guest"
      aria-label="Search room number or guest"
      className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-faint transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
    
      {query &&
    <button
      type="button"
      onClick={() => setQuery('')}
      aria-label="Clear search"
      className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink">
      
          <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
    }
    </div>;


  const viewToggle =
  <div className="flex h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white p-0.5">
      {(
    [
    { key: 'grid', Icon: LayoutGridIcon, label: 'Grid view' },
    { key: 'list', Icon: ListIcon, label: 'List view' }] as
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
      
          <option.Icon className="h-4 w-4" aria-hidden="true" />
        </button>
    )}
    </div>;


  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to locations"
            title="Back to locations"
            className="flex h-9 shrink-0 items-center gap-1 rounded-lg px-1.5 text-[12.5px] font-semibold text-ink-muted transition-colors hover:bg-slate-100 hover:text-brand lg:pr-2.5">
            
            <ChevronLeftIcon className="h-4.5 w-4.5" aria-hidden="true" />
            <span className="hidden lg:inline">Locations</span>
          </button>
          <h1 className="mr-auto min-w-0 truncate">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-muted">{building}</span>
            <span className="block truncate text-lg font-bold leading-tight tracking-tight text-brand sm:text-xl">
              {floor ?? 'All floors'}
            </span>
          </h1>

          <div className="hidden min-w-0 flex-1 items-center gap-2 sm:flex sm:max-w-[19rem]">
            {searchField}
            {viewToggle}
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            {searchOpen ? null :
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search room or guest"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:text-brand">
              
                <SearchIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            }
            {viewToggle}
          </div>
        </div>

        {searchOpen && <div className="mt-2 sm:hidden">{searchField}</div>}

        <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-2 xl:grid-cols-7">
          <FilterCard
            label="All rooms"
            value={counts.All}
            active={filter === 'All'}
            onClick={() => setFilter('All')}
            icon={<DoorOpenIcon className="h-4 w-4 text-ink-muted" aria-hidden="true" />} />
          
          {hkStates.map((state) =>
          <FilterCard
            key={state}
            label={state}
            value={counts[state]}
            active={filter === state}
            onClick={() => toggle(state)}
            icon={<span className={`h-3 w-3 rounded-full ${hkStateStyles[state].dot}`} aria-hidden="true" />} />

          )}
          <FilterCard
            label="Being serviced"
            value={counts.Servicing}
            active={filter === 'Servicing'}
            onClick={() => toggle('Servicing')}
            icon={<CleaningIcon className="h-4 w-4" />} />
          
          <FilterCard
            label="Discrepancy"
            value={counts.Discrepancy}
            active={filter === 'Discrepancy'}
            onClick={() => toggle('Discrepancy')}
            icon={<TriangleAlertIcon className="h-4 w-4 text-rose-500" aria-hidden="true" />}
            caption={`Sleep ${counts.Sleep} · Keep ${counts.Keep}`} />
          
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="flex items-center gap-1.5 text-[11px] text-ink-muted">
            <CakeIcon className="h-3.5 w-3.5 text-pink-500" aria-hidden="true" />
            Birthday
          </span>
          {filter !== 'All' &&
          <button
            type="button"
            onClick={() => setFilter('All')}
            className="ml-auto flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline">
            
              <XIcon className="h-3 w-3" aria-hidden="true" />
              Clear filter: {filter}
            </button>
          }
        </div>
      </div>

      <div
        className={`min-h-0 flex-1 ${view === 'grid' ? 'scroll-thin overflow-y-auto px-3 py-3 sm:px-4' : 'flex flex-col px-3 py-3 sm:px-4'}`}>
        
        {visibleRooms.length === 0 ?
        <p className="rounded-xl border border-slate-200 bg-white px-4 py-10 text-center text-[13px] text-ink-muted">
            No room matches this filter or search.
          </p> :
        view === 'grid' ?
        groups.map((group) =>
        <section key={group.floor} aria-label={group.floor} className="mb-4 last:mb-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <h2 className="text-[12.5px] font-bold text-ink">{group.floor}</h2>
                <span className="text-[11px] tabular-nums text-ink-muted">{group.rooms.length} rooms</span>
                {/* Single-floor view: the summary cards above already carry these counts. */}
                {floor === null &&
            <>
                    <span className="h-3 w-px bg-slate-300" aria-hidden="true" />
                    <HkRatioBar layout="inline" counts={floorCounts(group.floor)} />
                  </>
            }
              </div>
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8">
                {group.rooms.map((room) =>
            <RoomTile
              key={room.number}
              room={room}
              selected={selected === room.number}
              onSelect={() => onSelectRoom(room.number)} />

            )}
              </ul>
            </section>
        ) :

        <RoomTable rooms={visibleRooms} selected={selected} onSelectRoom={onSelectRoom} />
        }
      </div>
    </div>);

}

function FilterCard({
  label,
  value,
  active,
  onClick,
  icon,
  caption







}: {label: string;value: number;active: boolean;onClick: () => void;icon: React.ReactNode;caption?: string;}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={caption ? `${label} — ${caption}` : label}
      className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition-colors sm:gap-2 sm:px-2.5 ${
      active ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-200'}`
      }>
      
      <span className="flex shrink-0 items-center">{icon}</span>
      <span className="hidden min-w-0 flex-1 sm:block">
        <span className="block truncate text-[10.5px] font-semibold uppercase tracking-wide text-ink-muted">
          {label}
        </span>
        {caption && <span className="block truncate text-[10px] text-ink-faint">{caption}</span>}
      </span>
      <span className="ml-auto shrink-0 text-[15px] font-bold leading-none tabular-nums text-ink sm:text-lg">
        {value}
      </span>
    </button>);

}

const columns = [
'Room',
'Type',
'HK status',
'Sys status',
'Guest',
'Guest status',
'Arrival',
'Departure',
'Next arrival',
'Assign to',
'Unit',
'Time',
'Tags',
'Note'];


/** Excel-like view of the same rooms, with a frozen header. */
function RoomTable({
  rooms,
  selected,
  onSelectRoom




}: {rooms: WorksheetRoom[];selected: string | null;onSelectRoom: (number: string) => void;}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-300 bg-white">
      <div className="scroll-thin min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 z-10">
            <tr className="bg-brand-100">
              {columns.map((head) =>
              <th
                key={head}
                scope="col"
                className="whitespace-nowrap border-b-2 border-brand-300 px-2.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-brand-800">
                
                  {head}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => {
              const leadGuest = room.guests[0];
              return (
                <tr
                  key={room.number}
                  onClick={() => onSelectRoom(room.number)}
                  className={`cursor-pointer border-b border-slate-300/70 transition-colors last:border-0 hover:bg-brand-50 ${
                  selected === room.number ? 'bg-brand-50' : room.confidential ? 'bg-red-50/50' : ''}`
                  }>
                  
                  <td className="relative whitespace-nowrap py-1.5 pl-3 pr-2.5">
                    <span
                      className={`absolute inset-y-0 left-0 w-1 ${hkStateStyles[room.hkState].dot}`}
                      aria-hidden="true" />
                    
                    <span className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold tabular-nums text-ink">{room.number}</span>
                      {room.confidential && <ConfidentialBadge size="xs" />}
                      {room.cleaning && <CleaningIcon className="h-4 w-4" />}
                      {roomHasBirthday(room) &&
                      <CakeIcon className="h-3.5 w-3.5 text-pink-500" aria-label="Birthday today" />
                      }
                      {room.discrepancy &&
                      <span
                        className={`rounded px-1 py-0.5 text-[9.5px] font-bold uppercase ring-1 ${
                        discrepancyStyles[room.discrepancy].chip}`
                        }>
                        
                          {discrepancyStyles[room.discrepancy].label}
                        </span>
                      }
                    </span>
                  </td>
                  <td className="max-w-[9rem] truncate px-2.5 py-1.5 text-[12px] text-ink-muted">{room.roomType}</td>
                  <td className="whitespace-nowrap px-2.5 py-1.5">
                    <span
                      className={`block h-3 w-3 rounded-full ${hkStateStyles[room.hkState].dot}`}
                      title={room.hkState}
                      aria-label={room.hkState} />
                    
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5">
                    <OccupancyStatus occupancy={room.occupancy} />
                  </td>
                  <td className="max-w-[15rem] truncate px-2.5 py-1.5 text-[12px] text-ink">
                    {leadGuest ?
                    <>
                        <span className="tabular-nums text-ink-faint">({room.pax})</span>{' '}
                        {room.confidential ? <ConfidentialGuestName /> : guestDisplayName(leadGuest)}
                      </> :

                    ''
                    }
                  </td>
                  <td
                    className={`whitespace-nowrap px-2.5 py-1.5 text-[12px] font-semibold ${
                    guestStatusStyles[room.guestStatus]}`
                    }>
                    
                    {room.guestStatus === 'No Guest' ? '' : room.guestStatus}
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                    {room.arrival}
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                    {room.departure}
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-brand-700">
                    {room.nextArrival ?? ''}
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] text-ink-muted">
                    {room.cleaningBy?.staff ?? room.attendant ?? ''}
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 text-right text-[12px] font-semibold tabular-nums text-ink">
                    {room.workUnit}
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 text-right text-[12px] tabular-nums text-ink-muted">
                    {room.standardTime}′
                  </td>
                  <td className="max-w-[12rem] px-2.5 py-1.5">
                    <span className="flex gap-1 overflow-hidden whitespace-nowrap">
                      {room.tags.map((tag) =>
                      <span
                        key={tag}
                        className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
                        
                          {tag}
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="max-w-[14rem] truncate px-2.5 py-1.5 text-[12px] text-ink-muted">{room.note ?? ''}</td>
                </tr>);

            })}
          </tbody>
        </table>
      </div>
    </div>);

}
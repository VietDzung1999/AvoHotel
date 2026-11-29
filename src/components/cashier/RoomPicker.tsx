import React, { useEffect, useRef } from 'react';
import { SearchIcon, SlidersHorizontalIcon, ClipboardCheckIcon, UsersIcon } from 'lucide-react';
import { cashierFloors, type CashierRoom } from '../../data/cashier';
import { useInspections } from '../../contexts/InspectionContext';
import { findingsOf, inspectionStatusStyles, statusLabel } from '../../data/inspections';

type RoomPickerProps = {
  rooms: CashierRoom[];
  query: string;
  floor: string;
  selected: string | null;
  /** Room highlighted from a notification jump. */
  focused?: string | null;
  totalRooms: number;
  noticeCount: number;
  onQueryChange: (value: string) => void;
  onFloorChange: (value: string) => void;
  onSelect: (roomNumber: string) => void;
  onOpenInspectionQueue: () => void;
};

export function RoomPicker({
  rooms,
  query,
  floor,
  selected,
  focused,
  totalRooms,
  noticeCount,
  onQueryChange,
  onFloorChange,
  onSelect,
  onOpenInspectionQueue
}: RoomPickerProps) {
  const { requestFor } = useInspections();
  const listRef = useRef<HTMLDivElement>(null);

  /** Scroll a notification's room into view inside the rail. */
  useEffect(() => {
    if (!focused || !listRef.current) return;
    const target = listRef.current.querySelector(`[data-room="${focused}"]`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focused, rooms]);

  return (
    <div className="flex min-h-0 flex-col">
      <div className="px-4 pt-3">
        <h1 className="text-base font-semibold tracking-tight text-ink">Cashier Center</h1>
        <div className="mt-2 flex items-center gap-1.5">
          <div className="relative min-w-0 flex-1">
            <SearchIcon
              className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
              strokeWidth={1.5}
              aria-hidden="true" />
            
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Room, guest, “group” or “REQ”..."
              aria-label="Search rooms"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-2 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100" />
            
          </div>
          <button
            type="button"
            aria-label="Advanced filters"
            title="Advanced filters"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:bg-slate-50 hover:text-brand">
            
            <SlidersHorizontalIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenInspectionQueue}
            title="Checkout Inspection Queue"
            aria-label="Checkout Inspection Queue"
            className="relative flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 text-[12px] font-medium text-brand transition-colors hover:bg-brand-100 xl:w-auto xl:px-2.5">
            
            <ClipboardCheckIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden 2xl:inline">Checkout Inspection Queue</span>
            <span className="hidden xl:inline 2xl:hidden">Inspection</span>
            {noticeCount > 0 &&
            <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
                {noticeCount}
              </span>
            }
          </button>
        </div>
        <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] text-ink-faint">
          Group keywords:
          {['REQ', 'group', 'TNK', 'EXOTISSIMO'].map((keyword) =>
          <button
            key={keyword}
            type="button"
            onClick={() => onQueryChange(keyword)}
            className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
            
              {keyword}
            </button>
          )}
        </p>
      </div>

      <div className="mt-2.5 flex items-center justify-between px-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">Floor map</p>
        <p className="text-xs text-brand">{totalRooms} rooms</p>
      </div>

      <div
        role="tablist"
        aria-label="Floors"
        className="scroll-hairline mx-4 mt-2 flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
        
        {cashierFloors.map((item) => {
          const active = item === floor;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onFloorChange(item)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              active ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
              }>
              
              {item}
            </button>);

        })}
      </div>

      <div ref={listRef} className="scroll-hairline mt-2 min-h-0 flex-1 overflow-y-auto px-4 pb-3">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 2xl:grid-cols-4">
          {rooms.map((room) => {
            const active = room.number === selected;
            const request = requestFor(room.number);
            const live = request && request.status !== 'Cancelled' ? request : null;
            const findings = live && live.status === 'Completed' ? findingsOf(live) : 0;
            return (
              <li key={room.number}>
                <button
                  type="button"
                  data-room={room.number}
                  onClick={() => onSelect(room.number)}
                  aria-pressed={active}
                  className={`flex h-[5.25rem] w-full flex-col rounded-lg border bg-white px-2.5 py-2 text-left transition-colors ${
                  room.number === focused ?
                  'border-brand ring-2 ring-brand-300' :
                  active ?
                  'border-brand ring-1 ring-brand-200' :
                  'border-slate-200 hover:border-brand-200'}`
                  }>
                  
                  <span className="flex items-center justify-between gap-1">
                    <span className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-ink">{room.number}</span>
                      {room.groupId &&
                      <UsersIcon className="h-3 w-3 text-brand" strokeWidth={2} aria-label="Group booking" />
                      }
                    </span>
                    <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-600">
                      In-House
                    </span>
                  </span>
                  <span className="mt-0.5 truncate text-[11px] text-ink-muted">{room.guest}</span>
                  <span className="mt-auto flex items-center justify-between gap-1">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                      room.balance > 0 ? 'text-amber-600' : 'text-rose-500'}`
                      }>
                      
                      {room.balance.toLocaleString('en-US')}
                    </span>
                    {live &&
                    <span
                      className={`truncate rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
                      findings > 0 ? 'bg-rose-50 text-rose-500' : inspectionStatusStyles[live.status].chip}`
                      }>
                      
                        {findings > 0 ? `⚠ ${findings}` : statusLabel(live)}
                      </span>
                    }
                  </span>
                </button>
              </li>);

          })}
        </ul>
        {rooms.length === 0 &&
        <p className="py-8 text-center text-xs text-ink-muted">No rooms match this search.</p>
        }
      </div>
    </div>);

}
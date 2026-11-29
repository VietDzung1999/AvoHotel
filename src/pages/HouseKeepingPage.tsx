import React, { useState } from 'react';
import {
  FilterIcon,
  LayoutGridIcon,
  ListIcon,
  Settings2Icon,
  TagIcon,
  XIcon,
  UserPlusIcon,
  UserMinusIcon,
  ClipboardCheckIcon } from
'lucide-react';
import { RoomStatusCard } from '../components/housekeeping/RoomStatusCard';
import { CheckoutInspectionTasksPanel } from '../components/housekeeping/CheckoutInspectionTasksPanel';
import { InspectionNotifications } from '../components/inspections/InspectionNotifications';
import { useInspections } from '../contexts/InspectionContext';
import { housekeepingRooms, housekeepingTotalRooms } from '../data/housekeeping';
import { notify } from '../components/notify';

const statusActions: {label: string;className: string;}[][] = [
[
{ label: 'Inspected', className: 'text-emerald-700' },
{ label: 'Clean', className: 'text-amber-700' },
{ label: 'Dirty', className: 'text-red-700' }],

[
{ label: 'TouchUp', className: 'text-orange-700' },
{ label: 'Vacant', className: 'text-slate-500' },
{ label: 'Occupied', className: 'text-cyan-700' }],

[
{ label: 'OOO', className: 'text-rose-600' },
{ label: 'OOI', className: 'text-slate-600' }]];



export function HouseKeepingPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [shiftFilter, setShiftFilter] = useState<string | null>('Shift: Afternoon Shift');
  const [tasksOpen, setTasksOpen] = useState(false);
  const [taskFocusRoom, setTaskFocusRoom] = useState<string | null>(null);
  const { hkNotices } = useInspections();

  const allSelected = selected.length === housekeepingRooms.length;
  const toggleRoom = (number: string) =>
  setSelected((prev) => prev.includes(number) ? prev.filter((entry) => entry !== number) : [...prev, number]);

  const applyStatus = (label: string) => {
    notify.success({
      title: `Marked as ${label}`,
      description: `${selected.length} room${selected.length > 1 ? 's' : ''} updated.`
    });
    setSelected([]);
  };

  return (
    <main className="relative flex h-full w-full flex-col bg-slate-50">
      {!tasksOpen &&
      <InspectionNotifications
        notices={hkNotices}
        onOpen={() => setTasksOpen(true)}
        onOpenRoom={(room) => {
          setTaskFocusRoom(room);
          setTasksOpen(true);
        }} />

      }
      <div className="scroll-hairline min-h-0 flex-1 overflow-y-auto px-3 pb-4 pt-4 sm:px-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">House Keeping</h1>
            <p className="mt-1 text-[13px] text-ink-muted sm:text-sm">
              Access housekeeping tools and reports quickly.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTasksOpen(true)}
              title="Checkout Inspection Tasks"
              aria-label="Checkout Inspection Tasks"
              className="relative flex h-10 w-10 items-center justify-center gap-2 rounded-lg border border-brand-200 bg-brand-50 text-sm font-medium text-brand transition-colors hover:bg-brand-100 lg:w-auto lg:px-3.5">
              
              <ClipboardCheckIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden lg:inline">Checkout Inspection Tasks</span>
              {hkNotices.length > 0 &&
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
                  {hkNotices.length}
                </span>
              }
            </button>
            <button
              type="button"
              title="Filters And Search"
              aria-label="Filters And Search"
              className="flex h-10 w-10 items-center justify-center gap-2 rounded-lg bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-600 lg:w-auto lg:px-3.5">
              
              <FilterIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden lg:inline">Filters And Search</span>
            </button>
            <div className="flex h-10 items-center rounded-lg border border-slate-200 bg-white p-1">
              {(['grid', 'list'] as const).map((mode) => {
                const Icon = mode === 'grid' ? LayoutGridIcon : ListIcon;
                const active = layout === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setLayout(mode)}
                    aria-label={`${mode} view`}
                    aria-pressed={active}
                    className={`flex h-8 w-8 items-center justify-center rounded transition-colors ${
                    active ? 'bg-slate-100 text-ink' : 'text-ink-faint hover:text-ink'}`
                    }>
                    
                    <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>);

              })}
            </div>
            <button
              type="button"
              aria-label="Housekeeping settings"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-600">
              
              <Settings2Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <TagIcon className="h-4 w-4 shrink-0 text-ink-faint" strokeWidth={1.6} aria-hidden="true" />
          {shiftFilter ?
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-ink">
              {shiftFilter}
              <button
              type="button"
              onClick={() => setShiftFilter(null)}
              aria-label="Remove shift filter"
              className="text-ink-faint transition-colors hover:text-ink">
              
                <XIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </span> :

          <span className="text-xs text-ink-muted">No filters applied.</span>
          }
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Room status" className="rounded-xl bg-white ring-1 ring-slate-200">
            <div className="flex flex-wrap items-center gap-3 px-4 py-3">
              <h2 className="text-base font-semibold text-ink">Room Status</h2>
              <label className="flex items-center gap-2 text-sm text-ink-muted">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={() => setSelected(allSelected ? [] : housekeepingRooms.map((room) => room.number))}
                  className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand-200" />
                
                Select All
              </label>
              <p className="ml-auto text-sm text-ink-muted">Showing {housekeepingTotalRooms} rooms</p>
            </div>

            <ul
              className={`border-t border-slate-100 p-3 ${
              layout === 'grid' ? 'grid gap-3 sm:grid-cols-2 2xl:grid-cols-4' : 'flex flex-col gap-2'}`
              }>
              
              {housekeepingRooms.map((room) =>
              <RoomStatusCard
                key={room.number}
                room={room}
                selected={selected.includes(room.number)}
                onToggle={() => toggleRoom(room.number)} />

              )}
            </ul>
          </section>

          <aside aria-label="Selected rooms" className="h-fit rounded-xl bg-white ring-1 ring-slate-200">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <h2 className="text-base font-semibold text-ink">Selected Rooms</h2>
              <button
                type="button"
                onClick={() => setSelected([])}
                disabled={selected.length === 0}
                className="rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50">
                
                Clear All
              </button>
            </div>
            {selected.length === 0 ?
            <p className="border-t border-slate-100 px-4 py-10 text-center text-sm text-ink-muted">
                No rooms selected
              </p> :

            <ul className="border-t border-slate-100 p-3">
                {selected.map((number) => {
                const room = housekeepingRooms.find((entry) => entry.number === number);
                return (
                  <li
                    key={number}
                    className="flex items-center gap-2 border-b border-slate-100 py-2 last:border-b-0">
                    
                      <span className="text-sm font-medium text-ink">{number}</span>
                      <span className="truncate text-xs text-ink-muted">{room?.type}</span>
                      <button
                      type="button"
                      onClick={() => toggleRoom(number)}
                      aria-label={`Remove room ${number}`}
                      className="ml-auto text-ink-faint transition-colors hover:text-rose-500">
                      
                        <XIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    </li>);

              })}
              </ul>
            }
          </aside>
        </div>
      </div>

      <footer className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white px-3 py-1.5 sm:px-6">
        <p className="hidden shrink-0 text-xs text-ink-muted sm:block">
          {selected.length} selected
        </p>
        <div className="scroll-hairline ml-auto flex min-w-0 items-center gap-1.5 overflow-x-auto">
          {statusActions.map((group, index) =>
          <div
            key={index}
            className="flex shrink-0 items-center rounded-md bg-slate-50 p-0.5 ring-1 ring-slate-200">
            
              {group.map((action) =>
            <button
              key={action.label}
              type="button"
              disabled={selected.length === 0}
              onClick={() => applyStatus(action.label)}
              className={`whitespace-nowrap rounded px-2 py-1 text-[12px] font-medium transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 ${action.className}`}>
              
                  {action.label}
                </button>
            )}
            </div>
          )}
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => applyStatus('assigned')}
            title="Assign Room"
            aria-label="Assign Room"
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-slate-200 px-2 text-[12px] font-medium text-ink transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">
            
            <UserPlusIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden xl:inline">Assign Room</span>
          </button>
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => applyStatus('unassigned')}
            title="Unassign Room"
            aria-label="Unassign Room"
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-slate-200 px-2 text-[12px] font-medium text-ink transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">
            
            <UserMinusIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden xl:inline">Unassign Room</span>
          </button>
        </div>
      </footer>

      <CheckoutInspectionTasksPanel
        open={tasksOpen}
        focusRoom={taskFocusRoom}
        onFocusHandled={() => setTaskFocusRoom(null)}
        onClose={() => {
          setTasksOpen(false);
          setTaskFocusRoom(null);
        }} />
      
    </main>);

}
import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchIcon, CalendarDaysIcon, UserIcon, PlusIcon, TagIcon, XIcon } from 'lucide-react';
import { ReservationSummary } from '../components/reservation/ReservationSummary';
import { ReservationTable, type ReservationViewMode } from '../components/reservation/ReservationTable';
import { BookingDetailPanel } from '../components/reservation/BookingDetailPanel';
import { NewReservationModal } from '../components/newReservation/NewReservationModal';
import { buildBookingDetail, reservationRows, reservationSummary, type ReservationRow } from '../data/reservations';

export function ReservationPage() {
  const [activeCounter, setActiveCounter] = useState('total');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ReservationViewMode>('reservation');
  const [selected, setSelected] = useState<ReservationRow | null>(null);
  const [newReservationOpen, setNewReservationOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);

  const activeLabel = reservationSummary.find((stat) => stat.key === activeCounter)?.label ?? 'Total Results';

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    // Group bookings lead the list so multi-room behaviour is the first thing on screen.
    const ordered = [...reservationRows].sort((a, b) => Number(b.group !== '-') - Number(a.group !== '-'));
    return ordered.filter((row) => {
      const matchesCounter = activeCounter === 'total' || row.counters.includes(activeCounter);
      const matchesTerm =
      !term ||
      [row.name, row.company, row.room, row.conf, row.folio].some((field) => field.toLowerCase().includes(term)) ||
      row.guests.some((guest) => guest.name.toLowerCase().includes(term));
      return matchesCounter && matchesTerm;
    });
  }, [activeCounter, query]);

  const openSearch = () => {
    setSearchOpen(true);
    window.setTimeout(() => searchInput.current?.focus(), 60);
  };

  return (
    <main className="relative flex h-full w-full flex-col gap-2.5 overflow-hidden px-2.5 py-3 sm:px-5 sm:py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-lg font-bold tracking-tight text-ink sm:text-xl">Search Information</h1>
          <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            <TagIcon className="h-3 w-3 text-orange-500" strokeWidth={1.8} aria-hidden="true" />
            Viewing by
            <span className="font-semibold text-orange-600">
              {viewMode === 'guest' ? 'Guest Name' : 'Reservation Name'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <AnimatePresence initial={false}>
            {searchOpen &&
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden">
              
                <label className="relative block">
                  <span className="sr-only">Search reservations</span>
                  <input
                  ref={searchInput}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setQuery('');
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Name, room, confirmation"
                  className="h-9 w-40 rounded-full border border-slate-200 bg-white pl-3 pr-8 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-56" />
                
                  <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    setQuery('');
                    setSearchOpen(false);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-ink-faint hover:text-ink">
                  
                    <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </label>
              </motion.div>
            }
          </AnimatePresence>

          {!searchOpen &&
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search reservations"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-muted transition-colors duration-150 ease-out hover:border-brand-300 hover:text-brand">
            
              <SearchIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          }

          <div className="flex h-9 items-center rounded-xl border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              aria-label="View by reservation name"
              aria-pressed={viewMode === 'reservation'}
              onClick={() => setViewMode('reservation')}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 ease-out ${
              viewMode === 'reservation' ?
              'bg-orange-500 text-white' :
              'text-ink-muted hover:bg-slate-100 hover:text-ink'}`
              }>
              
              <CalendarDaysIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="View by guest name"
              aria-pressed={viewMode === 'guest'}
              onClick={() => setViewMode('guest')}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 ease-out ${
              viewMode === 'guest' ? 'bg-brand text-white' : 'text-ink-muted hover:bg-slate-100 hover:text-ink'}`
              }>
              
              <UserIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            aria-label="New reservation"
            onClick={() => setNewReservationOpen(true)}
            className="flex h-9 items-center justify-center gap-1.5 rounded-xl bg-brand px-2.5 text-[13px] font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600 sm:px-3.5">
            
            <PlusIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span className="hidden sm:inline">New Reservation</span>
          </button>
        </div>
      </div>

      <ReservationSummary stats={reservationSummary} active={activeCounter} onSelect={setActiveCounter} />

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-3 py-2">
          <h2 className="truncate text-[13px] font-semibold text-ink">
            {viewMode === 'guest' ? 'Guest list' : 'Room list'}
            <span className="font-normal text-ink-muted"> &middot; {activeLabel}</span>
          </h2>
          {activeCounter !== 'total' &&
          <button
            type="button"
            onClick={() => setActiveCounter('total')}
            className="shrink-0 rounded-lg px-2 py-0.5 text-xs font-medium text-brand transition-colors duration-150 ease-out hover:bg-brand-50">
            
              Clear filter
            </button>
          }
        </div>

        <ReservationTable rows={rows} mode={viewMode} selectedId={selected?.id} onSelect={setSelected} />

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-3 py-2">
          <p className="text-[11px] text-ink-muted">
            Showing <span className="font-semibold text-ink">{rows.length}</span> of{' '}
            <span className="font-semibold text-ink">{reservationRows.length}</span> reservations
          </p>
          <p className="hidden text-[11px] text-ink-faint sm:block">Select a row to open its booking detail</p>
        </div>
      </section>

      <AnimatePresence>
        {selected &&
        <BookingDetailPanel
          key={selected.id}
          detail={buildBookingDetail(selected)}
          onClose={() => setSelected(null)} />

        }
      </AnimatePresence>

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
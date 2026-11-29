import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, XIcon, BedDoubleIcon } from 'lucide-react';
import { Checkbox } from '../components/Checkbox';
import { HkBookingTable } from '../components/hkPosting/HkBookingTable';
import { MinibarPanels } from '../components/hkPosting/MinibarPanels';
import { SectionCard } from '../components/hkPosting/SectionCard';
import { useMediaQuery } from '../components/useIsDesktop';
import { hkBookings, minibarLines, minibarPosts, type HkBooking, type MinibarPost } from '../data/hkPosting';

/** Ready-made keywords so the flow can be demoed without knowing the data. */
const demoKeywords = ['1007', 'NGUYEN', '8104', '173917', '1099220', 'TUI GROUP'];

export function HKPostingPage() {
  const [term, setTerm] = useState('');
  const [includeDummy, setIncludeDummy] = useState(false);
  /** Nothing is listed until the user actually runs a search. */
  const [search, setSearch] = useState<{term: string;includeDummy: boolean;} | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<HkBooking | null>(null);
  const [selectedPost, setSelectedPost] = useState<MinibarPost | null>(null);
  /** Below xl the posting pair moves into a modal instead of a second column. */
  const isWide = useMediaQuery('(min-width: 1280px)');

  const results = useMemo(() => {
    if (!search) return [];
    const keyword = search.term.trim().toLowerCase();
    return hkBookings.filter((booking) => {
      if (booking.dummy && !search.includeDummy) return false;
      if (!keyword) return true;
      return [booking.name, booking.room, booking.folio, booking.conf, booking.company].some((field) =>
      field.toLowerCase().includes(keyword)
      );
    });
  }, [search]);

  const runSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setSearch({ term, includeDummy });
    setSelectedBooking(null);
    setSelectedPost(null);
  };

  const clearSearch = () => {
    setTerm('');
    setSearch(null);
    setSelectedBooking(null);
    setSelectedPost(null);
  };

  const selectBooking = (booking: HkBooking) => {
    setSelectedBooking(booking);
    setSelectedPost(null);
  };

  /** Open postings belong to the selected booking; the detail list covers the whole room history. */
  const openPosts = selectedBooking ?
  minibarPosts.filter((post) => post.open && post.bookingId === selectedBooking.id) :
  [];
  const roomLines = selectedBooking ? minibarLines.filter((line) => line.room === selectedBooking.room) : [];

  return (
    <main className="flex h-full w-full flex-col gap-2.5 overflow-hidden px-2.5 py-3 sm:px-5 sm:py-4">
      <div className="min-w-0">
        <h1 className="text-base font-bold tracking-tight text-ink sm:text-lg xl:text-xl">HK Posting Management</h1>
        <p className="mt-0.5 text-[11px] text-ink-muted sm:text-xs">
          Search a booking, then review every minibar charge posted against its room.
        </p>
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col gap-2.5">
          <form onSubmit={runSearch} className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative min-w-[10rem] flex-1">
                <span className="sr-only">Search guest name, room, folio or confirmation number</span>
                <SearchIcon
                  className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                  aria-hidden="true" />
                
                <input
                  type="text"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="Guest name, room, folio or confirm #"
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
                
                {term &&
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-faint transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-ink">
                  
                    <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                }
              </label>

              <label className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-2.5">
                <Checkbox
                  checked={includeDummy}
                  label="Include dummy room"
                  onChange={() => setIncludeDummy((value) => !value)} />
                
                <span className="text-xs font-medium text-ink">Dummy rooms</span>
              </label>

              <button
                type="submit"
                className="flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600">
                
                <SearchIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Search
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-ink-muted">Try:</span>
              {demoKeywords.map((keyword) =>
              <button
                key={keyword}
                type="button"
                onClick={() => {
                  setTerm(keyword);
                  setSearch({ term: keyword, includeDummy });
                  setSelectedBooking(null);
                  setSelectedPost(null);
                }}
                className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-ink-muted transition-colors duration-150 ease-out hover:border-brand-200 hover:bg-brand-50 hover:text-brand">
                
                  {keyword}
                </button>
              )}
            </div>
          </form>

          {search ?
          <SectionCard title="Booking history" className="min-h-[16rem] flex-1">
              <HkBookingTable bookings={results} selectedId={selectedBooking?.id} onSelect={selectBooking} />
            </SectionCard> :

          <div className="flex min-h-[12rem] flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center">
              <SearchIcon className="h-7 w-7 text-ink-faint" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-sm font-semibold text-ink">Start with a search</p>
              <p className="max-w-sm text-xs text-ink-muted">
                Enter a guest name, room number, folio or confirmation number — or pick one of the sample keywords
                above.
              </p>
            </div>
          }
        </div>

        {isWide &&
        <MinibarPanels
          booking={selectedBooking}
          openPosts={openPosts}
          lines={roomLines}
          selectedPost={selectedPost}
          onSelectPost={setSelectedPost} />

        }
      </div>

      {/* Narrow screens open the posting pair as a sheet that stays clear of the top nav. */}
      <AnimatePresence>
        {!isWide && selectedBooking &&
        <div className="fixed inset-x-0 bottom-0 top-[104px] z-40 flex flex-col">
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-ink/30"
            onClick={() => setSelectedBooking(null)}
            aria-hidden="true" />
          
            <motion.section
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`Minibar postings for room ${selectedBooking.room}`}
            className="relative mx-auto flex h-full w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-slate-50 shadow-2xl">
            
              <header className="flex shrink-0 items-center gap-2.5 border-b border-brand-100 bg-brand-50 px-3 py-2">
                <BedDoubleIcon className="h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                <span className="text-lg font-bold leading-none tabular-nums text-ink">{selectedBooking.room}</span>
                <span className="min-w-0 truncate text-[13px] font-semibold text-ink">{selectedBooking.name}</span>
                <span className="hidden text-[11px] tabular-nums text-ink-muted sm:inline">
                  Folio <span className="font-semibold text-orange-600">{selectedBooking.folio}</span>
                </span>
                <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close minibar postings"
                className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-200 bg-white text-ink-muted transition-colors duration-150 ease-out hover:bg-brand-100 hover:text-brand">
                
                  <XIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </header>

              <div className="scroll-thin flex min-h-0 flex-1 flex-col overflow-y-auto p-2.5">
                <MinibarPanels
                booking={selectedBooking}
                openPosts={openPosts}
                lines={roomLines}
                selectedPost={selectedPost}
                onSelectPost={setSelectedPost} />
              
              </div>
            </motion.section>
          </div>
        }
      </AnimatePresence>
    </main>);

}
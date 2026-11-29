import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { LayoutGridIcon, ListIcon, PlusIcon, SearchIcon, UserSearchIcon, XIcon } from 'lucide-react';
import { guestDisplayName, type GuestRecord } from '../data/guestProfiles';
import { useGuestDirectory } from '../hooks/useGuestDirectory';
import { GuestCard } from '../components/guestProfile/GuestCard';
import { GuestProfileDrawer } from '../components/guestProfile/GuestProfileDrawer';
import { GuestSortMenu } from '../components/guestProfile/GuestSortMenu';
import { GuestTable } from '../components/guestProfile/GuestTable';

type ViewMode = 'grid' | 'list';

type GuestProfilePageProps = {onNewReservation: () => void;};

export function GuestProfilePage({ onNewReservation }: GuestProfilePageProps) {
  const directory = useGuestDirectory();
  const { guests, visible, query, setQuery, sort, setSort, duplicates } = directory;
  const [mode, setMode] = useState<ViewMode>('grid');
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [draft, setDraft] = useState<GuestRecord | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const current = guests.find((guest) => guest.id === openId) ?? null;
  const duplicatesOf = (guest: GuestRecord) =>
  (duplicates.get(guest.id) ?? []).map((id) => guests.find((entry) => entry.id === id)).filter((entry): entry is GuestRecord => Boolean(entry));

  const open = (guest: GuestRecord) => setOpenId(guest.id);

  const openSearch = () => {
    setSearchOpen(true);
    window.setTimeout(() => searchRef.current?.focus(), 0);
  };

  return (
    <main className="flex h-full w-full flex-col overflow-hidden bg-slate-100">
      <header className="flex shrink-0 flex-wrap items-center gap-2 px-3 pb-2.5 pt-3 sm:px-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-[18px] font-bold leading-tight text-ink">Guest Profile</h1>
          <p className="text-[12px] text-ink-muted">
            Manage your hotel guests · <span className="font-semibold tabular-nums text-ink">{visible.length}</span> of{' '}
            <span className="tabular-nums">{guests.length}</span> profiles
          </p>
        </div>

        <div className="flex items-center gap-2">
          {searchOpen || query ?
          <label className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-2.5 h-4 w-4 text-ink-faint" aria-hidden="true" />
              <span className="sr-only">Search guests</span>
              <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onBlur={() => !query && setSearchOpen(false)}
              placeholder="Name, phone, email, passport, ID…"
              className="h-9 w-44 rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-[12.5px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:w-72" />
            
              {query &&
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 flex h-6 w-6 items-center justify-center rounded text-ink-faint hover:text-ink">
              
                  <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
            }
            </label> :

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search guests"
            title="Search guests"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:text-ink">
            
              <SearchIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          }

          <GuestSortMenu sort={sort} onChange={(key) => setSort(key)} />

          <div role="radiogroup" aria-label="View mode" className="flex rounded-lg border border-slate-200 bg-white p-0.5">
            {([
            { key: 'grid', icon: LayoutGridIcon, label: 'Grid view' },
            { key: 'list', icon: ListIcon, label: 'List view' }] as
            const).map(({ key, icon: Icon, label }) =>
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={mode === key}
              aria-label={label}
              title={label}
              onClick={() => setMode(key)}
              className={`flex h-7 w-8 items-center justify-center rounded-md transition-colors duration-150 ${
              mode === key ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink'}`
              }>
              
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setOpenId(null);
              setDraft(directory.draft());
            }}
            aria-label="Add guest"
            title="Add guest"
            className="flex h-9 w-9 items-center justify-center gap-1.5 rounded-lg bg-brand text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-700 xl:w-auto xl:px-3">
            
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">Guest</span>
          </button>
        </div>
      </header>

      <div className={`flex min-h-0 flex-1 flex-col px-3 pb-3 sm:px-4 ${mode === 'grid' ? 'scroll-thin overflow-y-auto' : ''}`}>
        {visible.length === 0 ?
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <UserSearchIcon className="h-7 w-7 text-ink-faint" aria-hidden="true" />
            <p className="mt-2 text-[13px] font-semibold text-ink">No guests match “{query}”</p>
            <p className="text-[12px] text-ink-muted">Search by name, phone, email, passport or profile ID.</p>
            <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 h-8 rounded-lg border border-slate-200 px-3 text-[12.5px] font-semibold text-ink transition-colors hover:bg-slate-50">
            
              Clear search
            </button>
          </div> :
        mode === 'grid' ?
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {visible.map((guest) =>
          <GuestCard
            key={guest.id}
            guest={guest}
            selected={guest.id === openId}
            onOpen={() => open(guest)} />

          )}
          </div> :

        <div className="min-h-0 flex-1">
            <GuestTable
            guests={visible}
            activeId={openId}
            sort={sort}
            onSort={(key) => setSort(key)}
            onOpen={open} />
          
          </div>
        }
      </div>

      <AnimatePresence>
        {current &&
        <GuestProfileDrawer
          key="guest-drawer"
          guest={current}
          duplicates={duplicatesOf(current)}
          onClose={() => setOpenId(null)}
          onSave={(record) => {
            directory.update(record);
            toast.success(`Profile #${record.id} saved`);
          }}
          onOpenGuest={open}
          onMerge={(keep, drop) => {
            directory.merge(keep.id, drop.id);
            toast.success(`Profile #${drop.id} merged into #${keep.id}`);
          }}
          onNewReservation={(guest) => {
            toast.success(`New reservation started for ${guestDisplayName(guest)}`);
            setOpenId(null);
            onNewReservation();
          }}
          onDelete={(guest) => {
            directory.remove(guest.id);
            setOpenId(null);
            toast.success(`Profile #${guest.id} deleted`);
          }} />

        }
      </AnimatePresence>

      <AnimatePresence>
        {draft &&
        <GuestProfileDrawer
          key="guest-create"
          mode="create"
          guest={draft}
          duplicates={[]}
          onClose={() => setDraft(null)}
          onSave={(record) => {
            directory.insert(record);
            setDraft(null);
            setOpenId(record.id);
            toast.success(`Profile #${record.id} created`);
          }}
          onOpenGuest={open}
          onMerge={() => undefined}
          onNewReservation={() => undefined}
          onDelete={() => setDraft(null)} />

        }
      </AnimatePresence>
    </main>);

}
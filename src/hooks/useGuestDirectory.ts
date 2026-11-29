import { useMemo, useState } from 'react';
import {
  amountValue,
  blankGuestRecord,
  findDuplicates,
  guestDisplayName,
  guestProfiles,
  mergeProfiles,
  profileDateValue,
  type GuestRecord } from
'../data/guestProfiles';

export type SortKey = 'lastVisit' | 'name' | 'revenue' | 'stays';
export type SortDir = 'asc' | 'desc';
export type SortState = {key: SortKey;dir: SortDir;};

/** Natural first direction per key: names A→Z, everything else newest / highest first. */
export const defaultDir: Record<SortKey, SortDir> = { lastVisit: 'desc', name: 'asc', revenue: 'desc', stays: 'desc' };

const sortValue: Record<SortKey, (guest: GuestRecord) => number | string> = {
  lastVisit: (guest) => profileDateValue(guest.lastVisit),
  name: (guest) => [guest.lastName, guest.firstName].filter(Boolean).join(' ').toLowerCase(),
  revenue: (guest) => amountValue(guest.totalRevenue),
  stays: (guest) => guest.totalStays
};

/** Guest Profile list state: search, sort and profile mutations. */
export function useGuestDirectory() {
  const [guests, setGuests] = useState<GuestRecord[]>(guestProfiles);
  const [query, setQuery] = useState('');
  const [sort, setSortState] = useState<SortState>({ key: 'lastVisit', dir: 'desc' });

  const duplicates = useMemo(() => findDuplicates(guests), [guests]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = guests.filter((guest) =>
    !term ?
    true :
    [guestDisplayName(guest), guest.id, guest.phone, guest.email, guest.passport, guest.salutation, guest.company].
    join(' ').
    toLowerCase().
    includes(term)
    );
    const read = sortValue[sort.key];
    const factor = sort.dir === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => {
      const left = read(a);
      const right = read(b);
      if (left === right) return 0;
      return (left > right ? 1 : -1) * factor;
    });
  }, [guests, query, sort]);

  /** Same key flips direction; a new key starts in its natural direction. */
  const setSort = (key: SortKey, dir?: SortDir) =>
  setSortState((current) => ({
    key,
    dir: dir ?? (current.key === key ? current.dir === 'asc' ? 'desc' : 'asc' : defaultDir[key])
  }));

  const remove = (id: string) => setGuests((current) => current.filter((guest) => guest.id !== id));

  const merge = (keepId: string, dropId: string) =>
  setGuests((current) => {
    const keep = current.find((guest) => guest.id === keepId);
    const drop = current.find((guest) => guest.id === dropId);
    if (!keep || !drop) return current;
    const merged = mergeProfiles(keep, drop);
    return current.filter((guest) => guest.id !== dropId).map((guest) => guest.id === keepId ? merged : guest);
  });

  const insert = (record: GuestRecord) => setGuests((current) => [record, ...current]);

  const update = (record: GuestRecord) =>
  setGuests((current) => current.map((guest) => guest.id === record.id ? record : guest));

  const draft = () => blankGuestRecord(guests);

  return { guests, visible, query, setQuery, sort, setSort, duplicates, remove, merge, insert, update, draft };
}
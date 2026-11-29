import React, { useMemo, useState } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { movementGuests } from '../../data/hotelStatus';
import { DetailDrawer, DrawerTable, Pager } from './DetailDrawer';

const PAGE_SIZE = 20;

type MovementDetailDrawerProps = {label: string;rooms: number;onClose: () => void;};

export function MovementDetailDrawer({ label, rooms, onClose }: MovementDetailDrawerProps) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [page, setPage] = useState(1);
  const all = useMemo(() => movementGuests(label, rooms), [label, rooms]);
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((row) => [row.folio, row.name, row.room, row.company].some((value) => value.toLowerCase().includes(q)));
  }, [all, query]);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <DetailDrawer
      title={label}
      subtitle={`View detail ${label} with export options`}
      onClose={onClose}
      actions={
      searchOpen ?
      <label className="flex h-9 w-56 items-center gap-2 rounded-lg border border-brand-200 bg-white px-2.5">
            <SearchIcon className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder="Folio, name, room…"
          aria-label="Search guests"
          className="min-w-0 flex-1 bg-transparent text-[12.5px] focus:outline-none" />
        
            <button
          type="button"
          aria-label="Close search"
          onClick={() => {
            setQuery('');
            setSearchOpen(false);
          }}
          className="text-ink-muted hover:text-ink">
          
              <XIcon className="h-3.5 w-3.5" />
            </button>
          </label> :

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label="Search"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:border-brand-300 hover:text-brand">
        
            <SearchIcon className="h-4 w-4" />
          </button>

      }
      footer={<Pager page={page} pageSize={PAGE_SIZE} total={rows.length} onPage={setPage} />}>
      
      <DrawerTable head={['Seq', 'Folio', 'Name', 'VIP', 'Room#', 'RType', 'Arrival', 'Depart', '#Gst', 'Group', 'Company']}>
        {visible.map((row) =>
        <tr key={row.seq} className="text-ink hover:bg-brand-50/50">
            <td className="px-3 py-2 tabular-nums text-ink-muted">{row.seq}</td>
            <td className="px-3 py-2 font-semibold tabular-nums text-orange-600">{row.folio}</td>
            <td className="px-3 py-2">{row.name}</td>
            <td className="px-3 py-2 font-semibold text-amber-600">{row.vip}</td>
            <td className="px-3 py-2 font-semibold tabular-nums">{row.room}</td>
            <td className="px-3 py-2">{row.roomType}</td>
            <td className="px-3 py-2 tabular-nums">{row.arrival}</td>
            <td className="px-3 py-2 tabular-nums">{row.depart}</td>
            <td className="px-3 py-2 tabular-nums">{row.guests}</td>
            <td className="px-3 py-2">{row.group}</td>
            <td className="max-w-[14rem] truncate px-3 py-2" title={row.company}>
              {row.company}
            </td>
          </tr>
        )}
        {visible.length === 0 &&
        <tr>
            <td colSpan={11} className="px-3 py-10 text-center text-[12.5px] text-ink-muted">
              {all.length === 0 ? `No rooms in ${label} today.` : 'No guests match this search.'}
            </td>
          </tr>
        }
      </DrawerTable>
    </DetailDrawer>);

}
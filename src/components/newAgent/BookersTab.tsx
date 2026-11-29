import React, { useMemo, useState } from 'react';
import { BookUserIcon, SearchIcon } from 'lucide-react';
import type { Booker } from '../../data/travelAgents';
import { DataTableShell, type TableColumn } from './DataTableShell';
import { FormSection } from './FormControls';

type BookersTabProps = {
  bookers: Booker[];
};

const columns: TableColumn[] = [
{ key: 'accountId', label: 'Account ID', width: '14%' },
{ key: 'name', label: 'Booker Name', width: '28%' },
{ key: 'email', label: 'E-Mail', width: '26%' },
{ key: 'tel', label: 'Tel', width: '16%' },
{ key: 'fax', label: 'Fax', width: '16%' }];


export function BookersTab({ bookers }: BookersTabProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (keyword.length === 0) return bookers;
    return bookers.filter((booker) =>
    `${booker.accountId} ${booker.name} ${booker.email}`.toLowerCase().includes(keyword)
    );
  }, [bookers, query]);

  return (
    <FormSection
      icon={BookUserIcon}
      title="Bookers"
      description={`${bookers.length} people have booked through this agency · view only`}
      actions={
      <span className="relative">
          <SearchIcon
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
          aria-hidden="true" />
        
          <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search booker"
          aria-label="Search bookers"
          className="h-9 w-48 rounded-lg border border-slate-200 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
        
        </span>
      }>
      
      <DataTableShell columns={columns} minWidth="640px" maxHeight="24rem">
        {filtered.length === 0 ?
        <tr>
            <td colSpan={columns.length} className="px-3 py-12 text-center text-sm text-ink-muted">
              {bookers.length === 0 ? 'No bookers recorded for this agency yet.' : 'No booker matches your search.'}
            </td>
          </tr> :

        filtered.map((booker) =>
        <tr key={booker.id} className="border-t border-slate-100 odd:bg-slate-50/40">
              <td className="px-2.5 py-2 text-sm font-semibold tabular-nums text-brand">{booker.accountId}</td>
              <td className="px-2.5 py-2 text-sm font-medium uppercase text-ink">{booker.name}</td>
              <td className="px-2.5 py-2 text-sm text-ink">
                {booker.email ?
            <a href={`mailto:${booker.email}`} className="text-brand hover:underline">
                    {booker.email}
                  </a> :

            <span className="text-ink-faint">–</span>
            }
              </td>
              <td className="px-2.5 py-2 text-sm text-ink">
                {booker.tel || <span className="text-ink-faint">–</span>}
              </td>
              <td className="px-2.5 py-2 text-sm text-ink">
                {booker.fax || <span className="text-ink-faint">–</span>}
              </td>
            </tr>
        )
        }
      </DataTableShell>
    </FormSection>);

}
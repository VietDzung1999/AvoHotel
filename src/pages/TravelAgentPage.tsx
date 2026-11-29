import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { notify } from '../components/notify';
import {
  SearchIcon,
  SlidersHorizontalIcon,
  PlusIcon,
  XIcon,
  ChevronLeftIcon,
  ChevronRightIcon } from
'lucide-react';
import { TravelAgentTable } from '../components/TravelAgentTable';
import { AgentDetailDrawer } from '../components/AgentDetailDrawer';
import { NewAgentModal } from '../components/NewAgentModal';
import { FiltersPanel, defaultFilters, countActiveFilters, type AgentFilters } from '../components/FiltersPanel';
import { travelAgents, TOTAL_RESULTS, ACCOUNT_TYPES, type TravelAgent } from '../data/travelAgents';

function FilterChip({ label, onRemove }: {label: string;onRemove: () => void;}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 py-1 pl-3 pr-1.5 text-xs font-semibold text-brand">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="flex h-5 w-5 items-center justify-center rounded-full text-brand transition-colors hover:bg-brand-100">
        
        <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </span>);

}

const PAGE_SIZE = 10;

export function TravelAgentPage() {
  const [agents, setAgents] = useState<TravelAgent[]>(travelAgents);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<AgentFilters>(defaultFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<TravelAgent | null>(null);
  const [editing, setEditing] = useState<TravelAgent | null>(null);
  const [creating, setCreating] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mobileSearchOpen) searchInputRef.current?.focus();
  }, [mobileSearchOpen]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 550);
    return () => window.clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const accountName = filters.accountName.trim().toLowerCase();
    return agents.filter((agent) => {
      const matchesKeyword =
      keyword.length === 0 ||
      [agent.code, agent.name, agent.invoiceName, agent.address, agent.vatCode, agent.tel, ...agent.emails].
      join(' ').
      toLowerCase().
      includes(keyword);
      const matchesAccountName =
      accountName.length === 0 ||
      `${agent.name} ${agent.invoiceName}`.toLowerCase().includes(accountName);
      const vatKeyword = filters.vatCode.trim().toLowerCase();
      const matchesVat = vatKeyword.length === 0 || agent.vatCode.toLowerCase().includes(vatKeyword);
      const matchesSalesPerson = filters.salesPerson === 'all' || agent.salesPerson === filters.salesPerson;
      const matchesClass = filters.taClass === 'all' || agent.taClass === filters.taClass;
      const matchesType =
      filters.accountTypes.length === 0 ||
      (agent.accountTypes ?? []).some((type) => filters.accountTypes.includes(type));
      return (
        matchesKeyword && matchesAccountName && matchesVat && matchesSalesPerson && matchesClass && matchesType);

    });
  }, [agents, query, filters]);

  useEffect(() => {
    setPage(1);
  }, [query, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageAgents = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const activeFilterCount = countActiveFilters(filters);
  const isFiltering = query.trim().length > 0 || activeFilterCount > 0;
  const totalLabel = isFiltering ? filtered.length : TOTAL_RESULTS;
  const firstItem = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const lastItem = (currentPage - 1) * PAGE_SIZE + pageAgents.length;

  const nextCode = String(agents.reduce((max, agent) => Math.max(max, Number(agent.code) || 0), 0) + 1);

  const handleCreate = (agent: TravelAgent, addMore: boolean) => {
    const duplicate = agents.some(
      (item) => item.name.trim().toLowerCase() === agent.name.trim().toLowerCase()
    );
    if (duplicate) {
      notify.error({
        title: 'Could not create travel agency',
        description: `An agency named “${agent.name}” already exists.`
      });
      return false;
    }
    setAgents((previous) => [agent, ...previous]);
    setQuery('');
    setFilters(defaultFilters);
    setPage(1);
    if (!addMore) setCreating(false);
    notify.success({
      title: 'Travel agency created',
      description: `${agent.name} was added with client folio ${agent.code}.`
    });
    return true;
  };

  const handleUpdate = (agent: TravelAgent) => {
    const duplicate = agents.some(
      (item) => item.code !== agent.code && item.name.trim().toLowerCase() === agent.name.trim().toLowerCase()
    );
    if (duplicate) {
      notify.error({
        title: 'Could not save changes',
        description: `Another agency already uses the name “${agent.name}”.`
      });
      return false;
    }
    setAgents((previous) => previous.map((item) => item.code === agent.code ? agent : item));
    setEditing(null);
    notify.success({ title: 'Travel agency updated', description: `Changes to ${agent.name} were saved.` });
    return true;
  };

  return (
    <main className="relative flex h-full w-full flex-col px-3 py-4 sm:px-6 sm:py-5">
      <div className="mb-3 shrink-0 space-y-2 sm:mb-4 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:space-y-0">
        <h1 className="text-xl font-bold tracking-tight text-ink sm:mr-auto sm:text-2xl">Travel Agent</h1>

        <div className="flex items-center justify-end gap-2 sm:contents">
          <button
            type="button"
            onClick={() => setMobileSearchOpen(true)}
            aria-label="Search travel agents"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors sm:hidden ${
            mobileSearchOpen ? 'hidden' : 'flex'} ${
            query.length > 0 ? 'border-brand bg-brand-50 text-brand' : 'border-slate-200 bg-white text-ink'}`}>
            
            <SearchIcon className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className={`relative min-w-0 sm:block sm:w-64 sm:max-w-md lg:w-96 ${
            mobileSearchOpen ? 'flex-1' : 'hidden'}`
            }>
            
            <SearchIcon
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
              aria-hidden="true" />
            
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onBlur={() => {
                if (query.trim().length === 0) setMobileSearchOpen(false);
              }}
              placeholder="Search by name, invoice name, ..."
              aria-label="Search travel agents"
              className="h-11 w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
            
          </div>

          <div className="relative shrink-0">
          <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-label="Filters"
              className={`inline-flex h-11 w-11 items-center justify-center gap-2 rounded-xl border bg-white text-sm font-semibold transition-colors sm:w-auto sm:px-4 ${
              filtersOpen || activeFilterCount > 0 ?
              'border-brand bg-brand-50 text-brand' :
              'border-slate-200 text-ink hover:border-brand-200 hover:text-brand'}`
              }>
              
            <SlidersHorizontalIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 &&
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
              }
          </button>
          <AnimatePresence>
            {filtersOpen &&
              <FiltersPanel filters={filters} onApply={setFilters} onClose={() => setFiltersOpen(false)} />
              }
          </AnimatePresence>
        </div>

        <button
            type="button"
            onClick={() => setCreating(true)}
            aria-label="New travel agent"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-200 sm:w-auto sm:px-5">
            
            <PlusIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">New</span>
          </button>
        </div>
      </div>

      {activeFilterCount > 0 &&
      <div className="mb-3 flex shrink-0 flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Filtered by</span>
          {filters.accountName.trim().length > 0 &&
        <FilterChip
          label={`Name: ${filters.accountName.trim()}`}
          onRemove={() => setFilters({ ...filters, accountName: '' })} />

        }
          {filters.vatCode.trim().length > 0 &&
        <FilterChip
          label={`VAT: ${filters.vatCode.trim()}`}
          onRemove={() => setFilters({ ...filters, vatCode: '' })} />

        }
          {filters.salesPerson !== 'all' &&
        <FilterChip
          label={`Sales: ${filters.salesPerson}`}
          onRemove={() => setFilters({ ...filters, salesPerson: 'all' })} />

        }
          {filters.taClass !== 'all' &&
        <FilterChip
          label={`Class: ${filters.taClass}`}
          onRemove={() => setFilters({ ...filters, taClass: 'all' })} />

        }
          {filters.accountTypes.length !== ACCOUNT_TYPES.length &&
        <FilterChip
          label={`Type: ${filters.accountTypes.length > 0 ? filters.accountTypes.join(', ') : 'none'}`}
          onRemove={() => setFilters({ ...filters, accountTypes: [...ACCOUNT_TYPES] })} />

        }
          <button
          type="button"
          onClick={() => setFilters(defaultFilters)}
          className="rounded-full px-2.5 py-1 text-xs font-semibold text-brand underline-offset-2 transition-colors hover:underline">
          
            Clear all
          </button>
        </div>
      }

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <TravelAgentTable agents={pageAgents} loading={loading} onView={setSelected} onEdit={setEditing} />

        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-100 px-3 py-3 sm:px-5 sm:py-4">
          <p className="text-xs text-ink-muted sm:text-sm">
            Showing{' '}
            <strong className="font-semibold text-ink">
              {firstItem}-{lastItem}
            </strong>{' '}
            of <strong className="font-semibold text-ink">{totalLabel.toLocaleString('en-US')}</strong> results
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-sm font-semibold text-ink transition-colors hover:border-brand-200 hover:text-brand disabled:cursor-not-allowed disabled:border-slate-100 disabled:text-ink-faint disabled:hover:text-ink-faint sm:h-9 sm:w-auto sm:px-4">
              
              <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              type="button"
              onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
              className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-sm font-semibold text-ink transition-colors hover:border-brand-200 hover:text-brand disabled:cursor-not-allowed disabled:border-slate-100 disabled:text-ink-faint disabled:hover:text-ink-faint sm:h-9 sm:w-auto sm:px-4">
              
              <span className="hidden sm:inline">Next</span>
              <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && <AgentDetailDrawer agent={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {creating &&
        <NewAgentModal nextCode={nextCode} onClose={() => setCreating(false)} onCreate={handleCreate} />
        }
      </AnimatePresence>
      <AnimatePresence>
        {editing &&
        <NewAgentModal
          key={editing.code}
          nextCode={editing.code}
          agent={editing}
          onClose={() => setEditing(null)}
          onCreate={(agent) => handleUpdate(agent)} />

        }
      </AnimatePresence>
    </main>);

}
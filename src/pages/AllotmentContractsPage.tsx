import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { notify } from '../components/notify';
import {
  SearchIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  AlertTriangleIcon,
  Trash2Icon,
  XIcon } from
'lucide-react';
import { DatePicker } from '../components/DatePicker';
import { ContractsTable } from '../components/contracts/ContractsTable';
import { NewContractPanel } from '../components/contracts/NewContractPanel';
import { StatusFilterMenu, type StatusFilter } from '../components/contracts/StatusFilterMenu';
import { NewAgentModal } from '../components/NewAgentModal';
import { allotmentContracts, formatContractDate, type AllotmentContract } from '../data/contracts';
import { travelAgents, type TravelAgent } from '../data/travelAgents';

export function AllotmentContractsPage() {
  const [contracts, setContracts] = useState<AllotmentContract[]>(allotmentContracts);
  const [query, setQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [date, setDate] = useState('2016-02-28');
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<AllotmentContract | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AllotmentContract | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('active');
  const [agents, setAgents] = useState<TravelAgent[]>(travelAgents);
  const [creatingAgency, setCreatingAgency] = useState(false);
  const [presetAgentCode, setPresetAgentCode] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const nextAgentCode = String(agents.reduce((max, agent) => Math.max(max, Number(agent.code) || 0), 0) + 1);

  const handleCreateAgency = (agent: TravelAgent) => {
    setAgents((previous) => [agent, ...previous]);
    setCreatingAgency(false);
    setPresetAgentCode(agent.code);
    notify.success({
      title: 'Travel agency created',
      description: `${agent.name} is now selected for this contract.`
    });
    return true;
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) searchInputRef.current?.focus();
  }, [mobileSearchOpen]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return contracts.filter((contract) => {
      if (statusFilter !== 'all' && contract.status !== statusFilter) return false;
      if (keyword.length === 0) return true;
      return `${contract.code} ${contract.description} ${contract.partner} ${contract.partnerCode}`.
      toLowerCase().
      includes(keyword);
    });
  }, [contracts, query, statusFilter]);

  useEffect(() => {
    setPage(1);
  }, [query, pageSize, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageContracts = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const firstItem = filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = (currentPage - 1) * pageSize + pageContracts.length;

  const handleSave = (contract: AllotmentContract) => {
    const exists = contracts.some((item) => item.id === contract.id);
    const duplicateCode = contracts.some(
      (item) => item.id !== contract.id && item.code.toLowerCase() === contract.code.toLowerCase()
    );
    if (duplicateCode) {
      notify.error({
        title: exists ? 'Could not update contract' : 'Could not create contract',
        description: `Contract ID ${contract.code} is already used by another contract.`
      });
      return false;
    }
    setContracts((previous) =>
    exists ? previous.map((item) => item.id === contract.id ? contract : item) : [contract, ...previous]
    );
    setCreating(false);
    setEditing(null);
    setPresetAgentCode(null);
    notify.success({
      title: exists ? 'Contract updated' : 'Contract created',
      description: `${contract.code} · ${contract.partner}`
    });
    return true;
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    const removed = pendingDelete;
    setContracts((previous) => previous.filter((item) => item.id !== removed.id));
    setPendingDelete(null);
    setEditing(null);
    notify.success({ title: 'Contract removed', description: `${removed.code} · ${removed.partner}` });
  };

  return (
    <main className="relative flex h-full w-full flex-col px-3 py-4 sm:px-6 sm:py-5">
      <div className="mb-3 shrink-0 space-y-2 xl:mb-4 xl:flex xl:items-center xl:gap-3 xl:space-y-0">
        <h1 className="text-xl font-bold tracking-tight text-ink xl:mr-auto xl:text-2xl">Allotment Contracts</h1>

        <div className="flex items-center gap-2 xl:contents">
          <button
            type="button"
            onClick={() => setMobileSearchOpen(true)}
            aria-label="Search contracts"
            className={`h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors sm:hidden ${
            mobileSearchOpen ? 'hidden' : 'flex'} ${
            query.length > 0 ? 'border-brand bg-brand-50 text-brand' : 'border-slate-200 bg-white text-ink'}`}>
            
            <SearchIcon className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className={`relative min-w-0 flex-1 sm:block xl:w-96 xl:flex-none ${
            mobileSearchOpen ? 'block' : 'hidden'}`
            }>
            
            <SearchIcon
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
              aria-hidden="true" />
            
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search contracts by name, code or partner..."
              aria-label="Search contracts"
              className="h-11 w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100" />
            
          </div>

          {mobileSearchOpen &&
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setMobileSearchOpen(false);
            }}
            aria-label="Close search"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-muted transition-colors hover:text-ink sm:hidden">
            
              <XIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          }

          <div
            className={`items-center gap-2 xl:contents ${mobileSearchOpen ? 'hidden sm:flex' : 'flex'} ml-auto xl:ml-0`}>
            
            <DatePicker
              value={date}
              onChange={setDate}
              ariaLabel="Contract date"
              className="w-[9.75rem] shrink-0" />
            

            <StatusFilterMenu value={statusFilter} onChange={setStatusFilter} />

            <button
              type="button"
              onClick={() => setCreating(true)}
              aria-label="New contract"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-200 sm:w-auto sm:px-5">
              
              <PlusIcon className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">New Contract</span>
            </button>
          </div>
        </div>
      </div>

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <ContractsTable contracts={pageContracts} loading={loading} onEdit={setEditing} />

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-3 py-3 sm:px-5 sm:py-4">
          <p className="text-xs text-ink-muted sm:text-sm">
            Showing{' '}
            <strong className="font-semibold text-ink">
              {firstItem} to {lastItem}
            </strong>{' '}
            of <strong className="font-semibold text-ink">{filtered.length}</strong> results
          </p>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="contracts-page-size">
              Rows per page
            </label>
            <select
              id="contracts-page-size"
              value={pageSize}
              onChange={(event) => setPageSize(Number(event.target.value))}
              className="h-9 rounded-xl border border-slate-200 bg-white px-2 text-xs font-medium text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100 sm:text-sm">
              
              {[10, 20, 50].map((size) =>
              <option key={size} value={size}>
                  {size} per page
                </option>
              )}
            </select>
            <button
              type="button"
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-ink transition-colors hover:border-brand-200 hover:text-brand disabled:cursor-not-allowed disabled:border-slate-100 disabled:text-ink-faint">
              
              <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="flex h-9 min-w-9 items-center justify-center rounded-full bg-brand-50 px-2 text-sm font-semibold text-brand">
              {currentPage}
            </span>
            <button
              type="button"
              onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-ink transition-colors hover:border-brand-200 hover:text-brand disabled:cursor-not-allowed disabled:border-slate-100 disabled:text-ink-faint">
              
              <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {creating &&
        <NewContractPanel
          onClose={() => {
            setCreating(false);
            setPresetAgentCode(null);
          }}
          onSave={handleSave}
          agents={agents}
          presetAgentCode={presetAgentCode}
          onCreateAgency={() => setCreatingAgency(true)} />

        }
      </AnimatePresence>
      <AnimatePresence>
        {creatingAgency &&
        <NewAgentModal
          nextCode={nextAgentCode}
          onClose={() => setCreatingAgency(false)}
          onCreate={handleCreateAgency} />

        }
      </AnimatePresence>
      <AnimatePresence>
        {editing &&
        <NewContractPanel
          key={`edit-${editing.id}`}
          contract={editing}
          onClose={() => setEditing(null)}
          onSave={handleSave}
          onDelete={setPendingDelete}
          agents={agents} />

        }
      </AnimatePresence>

      <AnimatePresence>
        {pendingDelete &&
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0 bg-ink/40"
            onClick={() => setPendingDelete(null)}
            aria-hidden="true" />
          
            <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Delete contract"
            className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl">
            
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                  <AlertTriangleIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-ink">Remove this contract?</h2>
              </div>
              <p className="text-sm text-ink-muted">
                Contract <strong className="font-semibold text-ink">{pendingDelete.code}</strong> with{' '}
                <strong className="font-semibold text-ink">{pendingDelete.partner}</strong> will be permanently
                removed. This action cannot be undone.
              </p>
              <dl className="mt-3 space-y-1 rounded-xl bg-slate-50 px-3 py-2 text-xs text-ink-muted">
                <div className="flex justify-between gap-3">
                  <dt>Validity</dt>
                  <dd className="font-semibold text-ink">
                    {formatContractDate(pendingDelete.from)} – {formatContractDate(pendingDelete.to)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Rooms held</dt>
                  <dd className="font-semibold text-ink">
                    {Object.values(pendingDelete.allotments).reduce((sum, value) => sum + value, 0)} room(s)
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex justify-end gap-2">
                <button
                type="button"
                autoFocus
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink">
                
                  Cancel
                </button>
                <button
                type="button"
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-600">
                
                  <Trash2Icon className="h-4 w-4" aria-hidden="true" />
                  Remove contract
                </button>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </main>);

}
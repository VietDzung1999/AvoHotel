import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { XIcon, FilterIcon, SearchIcon, CheckIcon, ReceiptIcon } from 'lucide-react';
import { SALES_PERSONS, TA_CLASSES, ACCOUNT_TYPES, type AccountType } from '../data/travelAgents';

export type AgentFilters = {
  accountName: string;
  vatCode: string;
  salesPerson: string;
  taClass: string;
  accountTypes: AccountType[];
};

export const defaultFilters: AgentFilters = {
  accountName: '',
  vatCode: '',
  salesPerson: 'all',
  taClass: 'all',
  accountTypes: [...ACCOUNT_TYPES]
};

export function countActiveFilters(filters: AgentFilters) {
  return (
    (filters.accountName.trim().length > 0 ? 1 : 0) + (
    filters.vatCode.trim().length > 0 ? 1 : 0) + (
    filters.salesPerson !== 'all' ? 1 : 0) + (
    filters.taClass !== 'all' ? 1 : 0) + (
    filters.accountTypes.length !== ACCOUNT_TYPES.length ? 1 : 0));

}

const fieldClass =
'h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100';

type FiltersPanelProps = {
  filters: AgentFilters;
  onApply: (filters: AgentFilters) => void;
  onClose: () => void;
};

export function FiltersPanel({ filters, onApply, onClose }: FiltersPanelProps) {
  const [draft, setDraft] = useState<AgentFilters>(filters);

  useEffect(() => {
    setDraft(filters);
  }, [filters]);

  const toggleType = (type: AccountType) => {
    setDraft((previous) => ({
      ...previous,
      accountTypes: previous.accountTypes.includes(type) ?
      previous.accountTypes.filter((value) => value !== type) :
      [...previous.accountTypes, type]
    }));
  };

  const allChecked = draft.accountTypes.length === ACCOUNT_TYPES.length;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-x-0 bottom-0 top-16 z-40 bg-ink/40" />
      
      <div className="pointer-events-none fixed inset-x-0 bottom-0 top-16 z-50 flex items-center justify-center p-4 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:block sm:p-0 sm:pt-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="pointer-events-auto flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100vh-13rem)] sm:w-[24rem] sm:max-w-none"
          role="dialog"
          aria-label="Advanced filter">
          
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
          <FilterIcon className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 className="text-base font-bold text-ink">Advanced Filter</h2>
        </div>

        <div className="scroll-thin flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-muted">Account Name</span>
            <span className="relative block">
              <SearchIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                  aria-hidden="true" />
                
              <input
                  type="text"
                  value={draft.accountName}
                  onChange={(event) => setDraft({ ...draft, accountName: event.target.value })}
                  placeholder="Enter account name"
                  className={`${fieldClass} pl-9`} />
                
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-muted">VAT Code</span>
            <span className="relative block">
              <ReceiptIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                  aria-hidden="true" />
                
              <input
                  type="text"
                  value={draft.vatCode}
                  onChange={(event) => setDraft({ ...draft, vatCode: event.target.value })}
                  placeholder="Enter VAT code"
                  className={`${fieldClass} pl-9`} />
                
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-muted">Sales Person</span>
            <select
                value={draft.salesPerson}
                onChange={(event) => setDraft({ ...draft, salesPerson: event.target.value })}
                className={fieldClass}>
                
              <option value="all">Select Sales Person</option>
              {SALES_PERSONS.map((person) =>
                <option key={person} value={person}>
                  {person}
                </option>
                )}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-muted">TA Class</span>
            <select
                value={draft.taClass}
                onChange={(event) => setDraft({ ...draft, taClass: event.target.value })}
                className={fieldClass}>
                
              <option value="all">Select class</option>
              {TA_CLASSES.map((taClass) =>
                <option key={taClass} value={taClass}>
                  {taClass}
                </option>
                )}
            </select>
          </label>

          <fieldset>
            <legend className="mb-1 flex w-full items-baseline gap-2 text-[13px] font-semibold text-ink-muted">
              Account Type
              <span className="text-xs font-medium text-ink-faint">{draft.accountTypes.length} selected</span>
            </legend>

            <button
                type="button"
                onClick={() => setDraft({ ...draft, accountTypes: allChecked ? [] : [...ACCOUNT_TYPES] })}
                aria-pressed={allChecked}
                className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left transition-colors hover:bg-slate-50">
                
              <Box checked={allChecked} />
              <span className="text-sm font-semibold text-ink">Show All</span>
            </button>

            <div className="ml-4 border-l border-slate-100 pl-3">
              {ACCOUNT_TYPES.map((type) => {
                  const checked = draft.accountTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleType(type)}
                      aria-pressed={checked}
                      className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left transition-colors hover:bg-slate-50">
                      
                    <Box checked={checked} />
                    <span className="text-sm text-ink">{type}</span>
                  </button>);

                })}
            </div>
          </fieldset>
        </div>

        <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2.5">
          <button
              type="button"
              onClick={() => setDraft(defaultFilters)}
              className="rounded-xl px-2.5 py-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink">
              
            Clear All
          </button>
          <button
              type="button"
              onClick={() => {
                onApply(draft);
                onClose();
              }}
              className="flex-1 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600">
              
            Apply Filters
          </button>
          <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 transition-colors hover:bg-rose-100">
              
            <XIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          </div>
        </motion.div>
      </div>
    </>);

}

function Box({ checked }: {checked: boolean;}) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
      checked ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white'}`
      }>
      
      {checked && <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />}
    </span>);

}
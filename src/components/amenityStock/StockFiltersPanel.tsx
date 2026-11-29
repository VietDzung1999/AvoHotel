import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { stockCategories, stockLocations, type StockCategory } from '../../data/amenityStock';
import { Checkbox } from '../Checkbox';
import { useIsDesktop } from '../useIsDesktop';

export type StockFilters = {
  locations: string[];
  categories: StockCategory[];
};

export const emptyStockFilters: StockFilters = { locations: [], categories: [] };

export function countActiveFilters(filters: StockFilters) {
  return filters.locations.length + filters.categories.length;
}

type StockFiltersPanelProps = {
  open: boolean;
  filters: StockFilters;
  onChange: (filters: StockFilters) => void;
  onClose: () => void;
};

const ease = [0.23, 1, 0.32, 1] as const;

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value];
}

function CheckboxGroup<T extends string>({
  legend,
  allLabel,
  options,
  selected,
  onToggle,
  onSelectAll







}: {legend: string;allLabel: string;options: readonly T[];selected: T[];onToggle: (value: T) => void;onSelectAll: () => void;}) {
  const allOn = selected.length === 0;
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">{legend}</legend>
      <ul className="space-y-0.5">
        <li>
          <label className="flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1.5 transition-colors hover:bg-slate-50">
            <Checkbox checked={allOn} label={allLabel} onChange={onSelectAll} />
            <span className={`text-[12.5px] ${allOn ? 'font-semibold text-ink' : 'text-ink-muted'}`}>{allLabel}</span>
          </label>
        </li>
        {options.map((option) => {
          const isOn = selected.includes(option);
          return (
            <li key={option}>
              <label className="flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1.5 transition-colors hover:bg-slate-50">
                <Checkbox checked={isOn} label={option} onChange={() => onToggle(option)} />
                <span className={`truncate text-[12.5px] ${isOn ? 'font-semibold text-ink' : 'text-ink-muted'}`}>
                  {option}
                </span>
              </label>
            </li>);

        })}
      </ul>
    </fieldset>);

}

/** Location and category, multi-select. Dropdown on desktop, bottom sheet on mobile. */
export function StockFiltersPanel({ open, filters, onChange, onClose }: StockFiltersPanelProps) {
  const isDesktop = useIsDesktop();
  const activeCount = countActiveFilters(filters);

  const body =
  <div className="grid gap-4 sm:grid-cols-2">
      <CheckboxGroup
      legend="Location"
      allLabel="All locations"
      options={stockLocations}
      selected={filters.locations}
      onToggle={(value) => onChange({ ...filters, locations: toggle(filters.locations, value) })}
      onSelectAll={() => onChange({ ...filters, locations: [] })} />
    
      <CheckboxGroup
      legend="Category"
      allLabel="All categories"
      options={stockCategories}
      selected={filters.categories}
      onToggle={(value) => onChange({ ...filters, categories: toggle(filters.categories, value) })}
      onSelectAll={() => onChange({ ...filters, categories: [] })} />
    
    </div>;


  const footer =
  <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-3 py-2">
      <button
      type="button"
      onClick={() => onChange(emptyStockFilters)}
      disabled={activeCount === 0}
      className="text-[12px] font-semibold text-ink-muted transition-colors hover:text-brand disabled:opacity-40">
      
        Clear all
      </button>
      <button
      type="button"
      onClick={onClose}
      className="h-9 rounded-lg bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600">
      
        Apply{activeCount > 0 ? ` (${activeCount})` : ''}
      </button>
    </div>;


  if (isDesktop) {
    return (
      <AnimatePresence>
        {open &&
        <motion.div
          key="stock-filters-dropdown"
          role="dialog"
          aria-label="Stock filters"
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16, ease }}
          className="absolute right-0 top-[calc(100%+6px)] z-40 w-[26rem] origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2">
              <h2 className="text-[13px] font-semibold text-ink">Filters</h2>
              <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="flex h-7 w-7 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-white hover:text-ink">
              
                <XIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto px-3 py-3">{body}</div>
            {footer}
          </motion.div>
        }
      </AnimatePresence>);

  }

  return (
    <AnimatePresence>
      {open &&
      <>
          <motion.div
          key="stock-filters-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-ink/40" />
        
          <motion.div
          key="stock-filters-sheet"
          role="dialog"
          aria-label="Stock filters"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.26, ease }}
          className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-hidden rounded-t-2xl bg-white shadow-2xl">
          
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
              <h2 className="text-sm font-semibold text-ink">Filters</h2>
              <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
              
                <XIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[52vh] overflow-y-auto px-4 py-3">{body}</div>
            {footer}
          </motion.div>
        </>
      }
    </AnimatePresence>);

}
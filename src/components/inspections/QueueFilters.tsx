import React, { useState } from 'react';
import { SearchIcon, SlidersHorizontalIcon } from 'lucide-react';

type FilterField = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

type QueueFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  placeholder: string;
  searchLabel: string;
  fields: FilterField[];
};

function Select({ label, value, options, onChange }: FilterField) {
  return (
    <label className="flex min-w-[8rem] flex-1 flex-col gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-[13px] text-ink focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100">
        
        {options.map((option) =>
        <option key={option}>{option}</option>
        )}
      </select>
    </label>);

}

/** Search stays visible; the three selects collapse behind a Filter toggle on small screens. */
export function QueueFilters({ query, onQueryChange, placeholder, searchLabel, fields }: QueueFiltersProps) {
  const [expanded, setExpanded] = useState(false);
  const activeCount = fields.filter((field) => !field.value.startsWith('All') && field.value !== 'Today').length;

  return (
    <div className="shrink-0">
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <SearchIcon
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
            strokeWidth={1.5}
            aria-hidden="true" />
          
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={placeholder}
            aria-label={searchLabel}
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100" />
          
        </div>
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          title="Filter"
          className={`relative flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-[12px] font-medium transition-colors ${
          expanded ? 'border-brand bg-brand-50 text-brand' : 'border-slate-200 bg-white text-ink-muted'}`
          }>
          
          <SlidersHorizontalIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="hidden sm:inline">Filter</span>
          {activeCount > 0 &&
          <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
              {activeCount}
            </span>
          }
        </button>
      </div>

      <div className={`mt-2 flex-wrap items-end gap-2 ${expanded ? 'flex' : 'hidden'}`}>
        {fields.map((field) =>
        <Select key={field.label} {...field} />
        )}
      </div>
    </div>);

}
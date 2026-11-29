import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon, CheckIcon } from 'lucide-react';
import type { SortKey, SortState } from '../../hooks/useGuestDirectory';

type GuestSortMenuProps = {sort: SortState;onChange: (key: SortKey) => void;};

export const sortLabels: Record<SortKey, string> = {
  lastVisit: 'Last visit',
  name: 'Name',
  revenue: 'Total revenue',
  stays: 'Total stays'
};

/** Icon-only "Sort by" control; picking the active option again flips the direction. */
export function GuestSortMenu({ sort, onChange }: GuestSortMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const DirIcon = sort.dir === 'asc' ? ArrowUpIcon : ArrowDownIcon;
  const current = `Sort by ${sortLabels[sort.key]} (${sort.dir === 'asc' ? 'ascending' : 'descending'})`;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={current}
        title={current}
        className={`flex h-9 w-9 items-center justify-center rounded-lg border bg-white transition-colors duration-150 hover:text-ink ${
        open ? 'border-brand text-brand' : 'border-slate-200 text-ink-muted'}`
        }>
        
        <ArrowUpDownIcon className="h-4 w-4" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open &&
        <motion.ul
          role="menu"
          aria-label="Sort by"
          initial={{ opacity: 0, y: -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="absolute right-0 top-full z-30 mt-1.5 w-48 origin-top-right rounded-xl border border-slate-200 bg-white p-1 shadow-xl">
          
            <li className="px-2.5 pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">Sort by</li>
            {(Object.keys(sortLabels) as SortKey[]).map((key) => {
            const active = key === sort.key;
            return (
              <li key={key}>
                  <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    onChange(key);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors duration-150 ${
                  active ? 'bg-brand-50 font-semibold text-brand-700' : 'text-ink hover:bg-slate-50'}`
                  }>
                  
                    <span className="flex-1">{sortLabels[key]}</span>
                    {active && <DirIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                    {active && <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                </li>);

          })}
          </motion.ul>
        }
      </AnimatePresence>
    </div>);

}
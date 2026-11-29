import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontalIcon, CheckIcon } from 'lucide-react';

export type StatusFilter = 'active' | 'expired' | 'all';

type StatusFilterMenuProps = {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
};

const options: {id: StatusFilter;label: string;description: string;}[] = [
{ id: 'active', label: 'Active', description: 'Contracts still in effect' },
{ id: 'expired', label: 'Expired', description: 'Contracts past their end date' },
{ id: 'all', label: 'All', description: 'Every contract' }];


/** Icon button that opens the Active / Expired / All status filter. */
export function StatusFilterMenu({ value, onChange }: StatusFilterMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const current = options.find((option) => option.id === value) ?? options[0];

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Filter by status: ${current.label}`}
        title={`Status: ${current.label}`}
        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
        open || value !== 'active' ?
        'border-brand bg-brand-50 text-brand' :
        'border-slate-200 bg-white text-ink hover:border-brand-200 hover:text-brand'}`
        }>
        
        <SlidersHorizontalIcon className="h-4 w-4" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open &&
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          role="menu"
          aria-label="Contract status"
          className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1 shadow-2xl">
          
            <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">Status</p>
            {options.map((option) => {
            const active = option.id === value;
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
                className={`flex w-full items-start gap-2 px-3 py-2 text-left transition-colors ${
                active ? 'bg-brand-50' : 'hover:bg-slate-50'}`
                }>
                
                  <span className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-brand' : 'text-transparent'}`}>
                    <CheckIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-sm font-semibold ${active ? 'text-brand' : 'text-ink'}`}>
                      {option.label}
                    </span>
                    <span className="block text-[11px] text-ink-muted">{option.description}</span>
                  </span>
                </button>);

          })}
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, ChevronDownIcon, MapPinIcon } from 'lucide-react';
import { hotelLocations } from '../../data/hotelStatus';

type LocationSelectProps = {value: string;onChange: (value: string) => void;};

export const ALL_HOTELS = 'All Hotels';

/** "All Hotels" picker listing every building / deck and its floors. */
export function LocationSelect({ value, onChange }: LocationSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  const option = (key: string, label: string, indent = false) => {
    const active = value === key;
    return (
      <button
        key={key}
        type="button"
        role="option"
        aria-selected={active}
        onClick={() => pick(key)}
        className={`flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-[12.5px] transition-colors ${
        indent ? 'pl-6' : 'pl-2 font-semibold'} ${
        active ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-slate-50'}`}>
        
        <span className="flex-1 truncate">{label}</span>
        {active && <CheckIcon className="h-3.5 w-3.5 shrink-0" />}
      </button>);

  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-9 max-w-[16rem] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-[12.5px] font-medium text-ink transition-colors hover:border-brand-200">
        
        <MapPinIcon className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
        <span className="truncate">{value}</span>
        <ChevronDownIcon className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open &&
        <motion.div
          role="listbox"
          aria-label="Hotel location"
          initial={{ opacity: 0, y: -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="scroll-thin absolute right-0 z-30 mt-1.5 max-h-[22rem] w-60 origin-top-right overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
          
            {option(ALL_HOTELS, ALL_HOTELS)}
            {hotelLocations.map((group) =>
          <div key={group.building} className="mt-1 border-t border-slate-100 pt-1">
                {option(group.building, group.building)}
                {group.floors.map((floor) => option(`${group.building} · ${floor}`, floor, true))}
              </div>
          )}
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
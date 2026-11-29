import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PlusIcon,
  ChevronDownIcon,
  ArrowDownToLineIcon,
  ArrowUpFromLineIcon,
  ArrowLeftRightIcon,
  ScaleIcon } from
'lucide-react';

export type NewStockAction = 'receiving' | 'issue' | 'transfer' | 'adjustment';

type NewStockMenuProps = {
  onSelect: (action: NewStockAction) => void;
};

const ease = [0.23, 1, 0.32, 1] as const;

const actions: {
  key: NewStockAction;
  label: string;
  description: string;
  icon: React.ElementType;
}[] = [
{
  key: 'receiving',
  label: 'New Receiving',
  description: 'Bring supplier stock into a warehouse',
  icon: ArrowDownToLineIcon
},
{
  key: 'issue',
  label: 'New Issue & Handover',
  description: 'Issue to a floor, shift or employee',
  icon: ArrowUpFromLineIcon
},
{
  key: 'transfer',
  label: 'New Transfer',
  description: 'Move stock between two locations',
  icon: ArrowLeftRightIcon
},
{
  key: 'adjustment',
  label: 'New Adjustment',
  description: 'Correct a confirmed discrepancy',
  icon: ScaleIcon
}];


/** Split of the four documents that create stock movement, each with its purpose. */
export function NewStockMenu({ onSelect }: NewStockMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600">
        
        <PlusIcon className="h-4 w-4" aria-hidden="true" />
        New
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true" />
        
      </button>

      <AnimatePresence>
        {open &&
        <motion.ul
          key="new-stock-menu"
          role="menu"
          aria-label="Create new document"
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16, ease }}
          className="absolute right-0 top-[calc(100%+6px)] z-40 w-72 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl">
          
            {actions.map((action) => {
            const Icon = action.icon;
            return (
              <li key={action.key} role="none">
                  <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelect(action.key);
                    setOpen(false);
                  }}
                  className="group flex w-full items-start gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-brand-50">
                  
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-ink-muted transition-colors group-hover:bg-white group-hover:text-brand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-ink">{action.label}</span>
                      <span className="block text-[11px] leading-snug text-ink-muted">{action.description}</span>
                    </span>
                  </button>
                </li>);

          })}
          </motion.ul>
        }
      </AnimatePresence>
    </div>);

}
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek } from
'date-fns';

type DatePickerProps = {
  /** ISO date string (yyyy-MM-dd). */
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
  /** Slightly shorter control, to match form fields inside panels. */
  compact?: boolean;
};

const weekLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function DatePicker({ value, onChange, ariaLabel, className = '', compact = false }: DatePickerProps) {
  const selected = value ? parseISO(value) : null;
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => startOfMonth(selected ?? new Date()));
  const [position, setPosition] = useState<{top?: number;bottom?: number;left: number;} | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const measure = () => {
    const element = wrapperRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const width = 280;
    const left = Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8);
    const spaceBelow = window.innerHeight - rect.bottom;
    if (spaceBelow < 340 && rect.top > spaceBelow) {
      setPosition({ bottom: window.innerHeight - rect.top + 8, left });
    } else {
      setPosition({ top: rect.bottom + 8, left });
    }
  };

  useEffect(() => {
    if (!open) return;
    measure();
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (wrapperRef.current?.contains(target) || popupRef.current?.contains(target)) return;
      setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const handleReposition = () => measure();
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open]);

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month)),
    end: endOfWeek(endOfMonth(month))
  });

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setMonth(startOfMonth(selected ?? new Date()));
          measure();
          setOpen((previous) => !previous);
        }}
        aria-label={ariaLabel}
        aria-expanded={open}
        className={`flex w-full items-center gap-2 rounded-xl border bg-white px-3 text-sm font-medium transition-colors ${
        compact ? 'h-10' : 'h-11'} ${

        open ? 'border-brand text-brand' : 'border-slate-200 text-ink hover:border-brand-200'}`
        }>
        
        <CalendarIcon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
        <span className={`tabular-nums ${selected ? 'text-ink' : 'font-normal text-ink-faint'}`}>
          {selected ? format(selected, 'dd/MM/yyyy') : 'Select date'}
        </span>
        <ChevronDownIcon className="ml-auto h-4 w-4 text-ink-muted" aria-hidden="true" />
      </button>

      {createPortal(
        <AnimatePresence>
          {open && position &&
          <motion.div
            ref={popupRef}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            role="dialog"
            aria-label={`${ariaLabel} calendar`}
            style={{ top: position.top, bottom: position.bottom, left: position.left }}
            className="fixed z-[80] w-[17.5rem] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
            
            <div className="mb-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setMonth((current) => addMonths(current, -1))}
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
                
                <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-sm font-bold text-ink">{format(month, 'MMMM yyyy')}</span>
              <button
                type="button"
                onClick={() => setMonth((current) => addMonths(current, 1))}
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
                
                <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-1 grid grid-cols-7 gap-1">
              {weekLabels.map((label, index) =>
              <span
                key={`${label}-${index}`}
                className="flex h-7 items-center justify-center text-[11px] font-semibold uppercase text-ink-faint">
                
                  {label}
                </span>
              )}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((day) => {
                const isSelected = selected ? isSameDay(day, selected) : false;
                const outside = !isSameMonth(day, month);
                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    onClick={() => {
                      onChange(format(day, 'yyyy-MM-dd'));
                      setOpen(false);
                    }}
                    aria-current={isToday(day) ? 'date' : undefined}
                    className={`flex h-8 items-center justify-center rounded-lg text-sm tabular-nums transition-colors ${
                    isSelected ?
                    'bg-brand font-semibold text-white' :
                    outside ?
                    'text-ink-faint hover:bg-slate-50' :
                    'text-ink hover:bg-brand-50 hover:text-brand'} ${
                    !isSelected && isToday(day) ? 'ring-1 ring-brand-200' : ''}`}>
                    
                    {format(day, 'd')}
                  </button>);

              })}
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={() => {
                  onChange(format(new Date(), 'yyyy-MM-dd'));
                  setOpen(false);
                }}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-brand transition-colors hover:bg-brand-50">
                
                Today
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-ink-muted transition-colors hover:text-ink">
                
                Close
              </button>
            </div>
          </motion.div>
          }
        </AnimatePresence>,
        document.body
      )}
    </div>);

}
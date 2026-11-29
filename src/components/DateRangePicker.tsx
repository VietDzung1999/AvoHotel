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
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek } from
'date-fns';

export type DateRange = {from: string;to: string;};

type DateRangePickerProps = {
  /** ISO date strings (yyyy-MM-dd); empty strings mean "no bound". */
  value: DateRange;
  onChange: (value: DateRange) => void;
  ariaLabel: string;
  className?: string;
  compact?: boolean;
};

const weekLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** One calendar that captures a from/to range in two clicks. */
export function DateRangePicker({
  value,
  onChange,
  ariaLabel,
  className = '',
  compact = false
}: DateRangePickerProps) {
  const from = value.from ? parseISO(value.from) : null;
  const to = value.to ? parseISO(value.to) : null;
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => startOfMonth(from ?? new Date()));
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
    if (spaceBelow < 360 && rect.top > spaceBelow) {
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

  const pick = (day: Date) => {
    const iso = format(day, 'yyyy-MM-dd');
    // A complete range restarts on the next click; an open range closes.
    if (!from || from && to) {
      onChange({ from: iso, to: '' });
      return;
    }
    if (isBefore(day, from)) {
      onChange({ from: iso, to: value.from });
    } else {
      onChange({ from: value.from, to: iso });
    }
    setOpen(false);
  };

  const label = from ?
  to ?
  `${format(from, 'dd/MM/yyyy')} – ${format(to, 'dd/MM/yyyy')}` :
  `${format(from, 'dd/MM/yyyy')} – …` :
  'All dates';

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setMonth(startOfMonth(from ?? new Date()));
          measure();
          setOpen((previous) => !previous);
        }}
        aria-label={ariaLabel}
        aria-expanded={open}
        className={`flex w-full items-center gap-1.5 border bg-white font-medium transition-colors duration-150 ease-out ${
        compact ? 'h-8 rounded-lg px-2 text-[11px]' : 'h-11 rounded-xl px-3 text-xs'} ${
        open ? 'border-brand text-brand' : 'border-slate-200 text-ink hover:border-brand-200'}`}>
        
        <CalendarIcon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
        <span className={`truncate tabular-nums ${from ? 'text-ink' : 'font-normal text-ink-faint'}`}>{label}</span>
        <ChevronDownIcon className="ml-auto h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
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
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 ease-out hover:bg-brand-50 hover:text-brand">
                
                  <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-sm font-bold text-ink">{format(month, 'MMMM yyyy')}</span>
                <button
                type="button"
                onClick={() => setMonth((current) => addMonths(current, 1))}
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 ease-out hover:bg-brand-50 hover:text-brand">
                
                  <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mb-1 grid grid-cols-7 gap-1">
                {weekLabels.map((weekLabel, index) =>
              <span
                key={`${weekLabel}-${index}`}
                className="flex h-7 items-center justify-center text-[11px] font-semibold uppercase text-ink-faint">
                
                    {weekLabel}
                  </span>
              )}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {days.map((day) => {
                const isStart = from ? isSameDay(day, from) : false;
                const isEnd = to ? isSameDay(day, to) : false;
                const inRange = from && to ? isAfter(day, from) && isBefore(day, to) : false;
                const outside = !isSameMonth(day, month);
                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    onClick={() => pick(day)}
                    aria-current={isToday(day) ? 'date' : undefined}
                    className={`flex h-8 items-center justify-center rounded-lg text-sm tabular-nums transition-colors duration-150 ease-out ${
                    isStart || isEnd ?
                    'bg-brand font-semibold text-white' :
                    inRange ?
                    'bg-brand-50 text-brand' :
                    outside ?
                    'text-ink-faint hover:bg-slate-50' :
                    'text-ink hover:bg-brand-50 hover:text-brand'} ${
                    !isStart && !isEnd && isToday(day) ? 'ring-1 ring-brand-200' : ''}`}>
                    
                      {format(day, 'd')}
                    </button>);

              })}
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
                <span className="text-[11px] text-ink-muted">
                  {from && !to ? 'Pick the end date' : 'Pick a start date'}
                </span>
                <button
                type="button"
                onClick={() => {
                  onChange({ from: '', to: '' });
                  setOpen(false);
                }}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-brand transition-colors duration-150 ease-out hover:bg-brand-50">
                
                  All dates
                </button>
              </div>
            </motion.div>
          }
        </AnimatePresence>,
        document.body
      )}
    </div>);

}
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, CalendarIcon } from 'lucide-react';
import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  isWithinInterval,
  startOfMonth,
  startOfWeek } from
'date-fns';

export type StockPeriod = {from: Date;to: Date;};

type PeriodNavigatorProps = {
  value: StockPeriod;
  onChange: (value: StockPeriod) => void;
};

const ease = [0.23, 1, 0.32, 1] as const;
const weekLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function presetsFor(today: Date): {label: string;range: StockPeriod;}[] {
  return [
  { label: 'Today', range: { from: today, to: today } },
  { label: 'Yesterday', range: { from: addDays(today, -1), to: addDays(today, -1) } },
  { label: 'Last 7 days', range: { from: addDays(today, -6), to: today } },
  { label: 'This week', range: { from: startOfWeek(today), to: endOfWeek(today) } },
  { label: 'Next week', range: { from: startOfWeek(addDays(today, 7)), to: endOfWeek(addDays(today, 7)) } },
  { label: 'This month', range: { from: startOfMonth(today), to: endOfMonth(today) } },
  { label: 'Next month', range: { from: startOfMonth(addMonths(today, 1)), to: endOfMonth(addMonths(today, 1)) } },
  { label: 'Last month', range: { from: startOfMonth(addMonths(today, -1)), to: endOfMonth(addMonths(today, -1)) } }];

}

/**
 * Period control: step through days with the arrows, jump back with Today, or
 * open the calendar to pick a single date, a range, or a named period.
 */
export function PeriodNavigator({ value, onChange }: PeriodNavigatorProps) {
  const today = new Date();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => startOfMonth(value.from));
  const [draftFrom, setDraftFrom] = useState<Date | null>(null);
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

  const span = differenceInCalendarDays(value.to, value.from) + 1;
  const shift = (direction: -1 | 1) =>
  onChange({ from: addDays(value.from, direction * span), to: addDays(value.to, direction * span) });

  const isSingleDay = isSameDay(value.from, value.to);
  const label = isSingleDay ?
  format(value.from, 'MM/dd/yyyy') :
  `${format(value.from, 'MM/dd/yyyy')} – ${format(value.to, 'MM/dd/yyyy')}`;

  const days = eachDayOfInterval({ start: startOfWeek(startOfMonth(month)), end: endOfWeek(endOfMonth(month)) });

  const pick = (day: Date) => {
    if (!draftFrom) {
      setDraftFrom(day);
      onChange({ from: day, to: day });
      return;
    }
    const from = isBefore(day, draftFrom) ? day : draftFrom;
    const to = isBefore(day, draftFrom) ? draftFrom : day;
    onChange({ from, to });
    setDraftFrom(null);
    setOpen(false);
  };

  const activePreset = presetsFor(today).find(
    (preset) => isSameDay(preset.range.from, value.from) && isSameDay(preset.range.to, value.to)
  );

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex h-9 items-center rounded-lg border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Previous period"
          className="flex h-full w-8 items-center justify-center rounded-l-lg text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
          
          <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onChange({ from: today, to: today })}
          className={`h-full border-x border-slate-200 px-2.5 text-[12.5px] font-semibold transition-colors hover:bg-brand-50 hover:text-brand ${
          isSingleDay && isToday(value.from) ? 'text-brand' : 'text-ink'}`
          }>
          
          Today
        </button>
        <button
          type="button"
          onClick={() => {
            setMonth(startOfMonth(value.from));
            setDraftFrom(null);
            setOpen((state) => !state);
          }}
          aria-haspopup="dialog"
          aria-expanded={open}
          className={`flex h-full items-center gap-1.5 px-2.5 text-[12.5px] font-medium tabular-nums transition-colors hover:bg-brand-50 hover:text-brand ${
          open ? 'text-brand' : 'text-ink'}`
          }>
          
          <CalendarIcon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span className="whitespace-nowrap">{label}</span>
        </button>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Next period"
          className="flex h-full w-8 items-center justify-center rounded-r-lg border-l border-slate-200 text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
          
          <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {open &&
        <motion.div
          key="period-popover"
          role="dialog"
          aria-label="Select period"
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16, ease }}
          className="absolute left-0 top-[calc(100%+6px)] z-50 flex w-[min(92vw,30rem)] origin-top-left flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:left-auto sm:right-0 sm:origin-top-right sm:flex-row">
          
            <div className="min-w-0 flex-1 p-3">
              <div className="mb-2 flex items-center justify-between">
                <button
                type="button"
                onClick={() => setMonth((current) => addMonths(current, -1))}
                aria-label="Previous month"
                className="flex h-7 w-7 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
                
                  <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-[13px] font-bold text-ink">{format(month, 'MMMM yyyy')}</span>
                <button
                type="button"
                onClick={() => setMonth((current) => addMonths(current, 1))}
                aria-label="Next month"
                className="flex h-7 w-7 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand">
                
                  <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-7">
                {weekLabels.map((weekLabel, index) =>
              <span
                key={`${weekLabel}-${index}`}
                className="flex h-6 items-center justify-center text-[10px] font-semibold uppercase text-ink-faint">
                
                    {weekLabel}
                  </span>
              )}
              </div>

              <div className="grid grid-cols-7 gap-y-0.5">
                {days.map((day) => {
                const isStart = isSameDay(day, value.from);
                const isEnd = isSameDay(day, value.to);
                const inRange =
                !isStart &&
                !isEnd &&
                isWithinInterval(day, { start: value.from, end: value.to }) &&
                isAfter(value.to, value.from);
                const outside = !isSameMonth(day, month);
                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    onClick={() => pick(day)}
                    aria-current={isToday(day) ? 'date' : undefined}
                    className={`flex h-8 items-center justify-center rounded-md text-[12.5px] tabular-nums transition-colors ${
                    isStart || isEnd ?
                    'bg-brand font-semibold text-white' :
                    inRange ?
                    'bg-brand-50 text-brand-700' :
                    outside ?
                    'text-ink-faint hover:bg-slate-50' :
                    'text-ink hover:bg-brand-50 hover:text-brand'} ${
                    !isStart && !isEnd && isToday(day) ? 'ring-1 ring-brand-300' : ''}`}>
                    
                      {format(day, 'd')}
                    </button>);

              })}
              </div>

              <p className="mt-2 border-t border-slate-100 pt-2 text-[11px] text-ink-muted">
                {draftFrom ? 'Pick the end date, or pick the same day again' : 'Pick a day, or a start and end date'}
              </p>
            </div>

            <div className="shrink-0 border-t border-slate-200 p-2 sm:w-40 sm:border-l sm:border-t-0">
              <p className="px-1.5 pb-1 text-[10px] font-semibold uppercase tracking-wide text-ink-faint">Suggested</p>
              <ul className="grid grid-cols-2 gap-0.5 sm:grid-cols-1">
                {presetsFor(today).map((preset) =>
              <li key={preset.label}>
                    <button
                  type="button"
                  onClick={() => {
                    onChange(preset.range);
                    setDraftFrom(null);
                    setMonth(startOfMonth(preset.range.from));
                    setOpen(false);
                  }}
                  className={`w-full rounded-md px-2 py-1.5 text-left text-[12px] font-medium transition-colors ${
                  activePreset?.label === preset.label ?
                  'bg-brand-50 text-brand-700' :
                  'text-ink-muted hover:bg-slate-50 hover:text-ink'}`
                  }>
                  
                      {preset.label}
                    </button>
                  </li>
              )}
              </ul>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}

export function formatPeriod(period: StockPeriod) {
  return isSameDay(period.from, period.to) ?
  format(period.from, 'MMM dd, yyyy') :
  `${format(period.from, 'MMM dd')} – ${format(period.to, 'MMM dd, yyyy')}`;
}
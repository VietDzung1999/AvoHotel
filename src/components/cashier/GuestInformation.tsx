import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon, Building2Icon, BriefcaseIcon, UserRoundIcon } from 'lucide-react';
import type { CashierRoom } from '../../data/cashier';

type GuestInformationProps = {
  room: CashierRoom | null;
};

export function GuestInformation({ room }: GuestInformationProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <section aria-label="Guest information" className="border-t border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <h2 className="text-sm font-semibold text-ink">Guest Information</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-muted">{room ? room.guestSummary : 'No room selected'}</span>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            disabled={!room}
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
            
            Expand
            <ChevronDownIcon
              className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              strokeWidth={1.6}
              aria-hidden="true" />
            
          </button>
        </div>
      </div>

      {!room ?
      <div className="flex items-center gap-3 border-t border-slate-100 px-4 py-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-ink-faint">
            <UserRoundIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="text-xs text-ink-muted">Select a room from the floor map to load its guest details.</p>
        </div> :

      <AnimatePresence initial={false}>
          {expanded &&
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="overflow-hidden">
          
              <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">Outstanding balance</p>
                <p
              className={`text-sm font-semibold tabular-nums ${
              room.balance > 0 ? 'text-amber-600' : 'text-ink'}`
              }>
              
                  {room.balance.toLocaleString('en-US')}
                </p>
              </div>

              <dl className="mx-4 divide-y divide-slate-200 rounded-lg bg-slate-50 ring-1 ring-slate-200">
                <div className="flex items-center justify-between gap-3 px-3 py-2">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                    <Building2Icon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    Company
                  </dt>
                  <dd className="truncate text-[11px] font-semibold uppercase tracking-wide text-ink">
                    {room.company}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 px-3 py-2">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                    <BriefcaseIcon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    TA code
                  </dt>
                  <dd className="text-[11px] font-semibold uppercase tracking-wide text-ink">{room.taCode}</dd>
                </div>
              </dl>

              <ul className="mt-3">
                {room.guests.map((guest, index) =>
            <li
              key={guest.name}
              className={`flex items-center gap-3 border-t border-slate-100 px-4 py-2.5 ${
              index === 0 ? 'border-l-2 border-l-brand bg-brand-50/60' : ''}`
              }>
              
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-ink-muted">
                      {guest.initials}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-medium text-ink">{guest.name}</span>
                        {guest.primary &&
                  <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wide text-brand">
                            Primary
                          </span>
                  }
                      </span>
                      <span className="block truncate text-[11px] text-ink-muted">
                        {guest.stay} · {guest.nights} nights
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand">
                      {guest.status}
                    </span>
                  </li>
            )}
              </ul>
            </motion.div>
        }
        </AnimatePresence>
      }
    </section>);

}
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2Icon, AlertTriangleIcon, BellRingIcon, BanIcon, XIcon, UsersIcon } from 'lucide-react';
import { useInspections, type InspectionNotice } from '../../contexts/InspectionContext';

type InspectionNotificationsProps = {
  notices: InspectionNotice[];
  onOpen: () => void;
  /** Optional per-room jump: the cashier screen focuses the room instead of opening the queue. */
  onOpenRoom?: (room: string) => void;
};

export const noticeToneStyles: Record<
  InspectionNotice['tone'],
  {row: string;icon: string;chip: string;title: string;}> =
{
  completed: {
    row: 'border-l-2 border-emerald-400 bg-emerald-50/60',
    icon: 'text-emerald-600',
    chip: 'bg-emerald-100 text-emerald-700',
    title: 'text-emerald-700'
  },
  findings: {
    row: 'border-l-2 border-rose-400 bg-rose-50/60',
    icon: 'text-rose-500',
    chip: 'bg-rose-100 text-rose-600',
    title: 'text-rose-600'
  },
  requested: {
    row: 'border-l-2 border-amber-400 bg-amber-50/60',
    icon: 'text-amber-600',
    chip: 'bg-amber-100 text-amber-700',
    title: 'text-amber-700'
  },
  cancelled: {
    row: 'border-l-2 border-slate-300 bg-slate-50',
    icon: 'text-ink-muted',
    chip: 'bg-slate-200 text-ink',
    title: 'text-ink'
  }
};

export const noticeToneIcon: Record<
  InspectionNotice['tone'],
  React.ComponentType<{className?: string;strokeWidth?: number;}>> =
{
  completed: CheckCircle2Icon,
  findings: AlertTriangleIcon,
  requested: BellRingIcon,
  cancelled: BanIcon
};

/** Stacked feed under the top navigation: at most three updates, never scrolls. */
export function InspectionNotifications({ notices, onOpen, onOpenRoom }: InspectionNotificationsProps) {
  const { markNoticeRead } = useInspections();
  const [dismissed, setDismissed] = useState<string[]>([]);
  const visible = notices.filter((notice) => !dismissed.includes(notice.id));

  if (visible.length === 0) return null;

  const shown = visible.slice(0, 3);
  const hidden = visible.length - shown.length;

  return (
    <div className="pointer-events-none absolute right-3 top-3 z-30 w-[calc(100%-1.5rem)] sm:w-[21rem]">
      <div className="pointer-events-auto overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-slate-200">
        <ul className="divide-y divide-slate-100">
          <AnimatePresence initial={false}>
            {shown.map((notice) => {
              const tone = noticeToneStyles[notice.tone];
              const Icon = noticeToneIcon[notice.tone];
              return (
                <motion.li
                  key={notice.id}
                  layout
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  className={tone.row}>
                  
                  <div className="flex items-start gap-2 px-2.5 py-2">
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${tone.icon}`} strokeWidth={1.8} aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => {
                        markNoticeRead(notice.id);
                        if (onOpenRoom) onOpenRoom(notice.roomNumber);else
                        onOpen();
                      }}
                      className="min-w-0 flex-1 text-left">
                      
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[12px] font-semibold text-ink">{notice.room}</span>
                        {notice.rooms.length > 1 &&
                        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-brand-50 px-1 text-[10px] font-semibold text-brand">
                            <UsersIcon className="h-2.5 w-2.5" strokeWidth={2.4} aria-hidden="true" />
                            {notice.rooms.length}
                          </span>
                        }
                        <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${tone.chip}`}>
                          {notice.status}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-ink">{notice.subtitle}</span>
                      <span className="block truncate text-[11px] text-ink-muted">{notice.detail}</span>
                    </button>
                    <span className="shrink-0 text-[10px] tabular-nums text-ink-faint">{notice.time}</span>
                    <button
                      type="button"
                      onClick={() => setDismissed((prev) => [...prev, notice.id])}
                      aria-label={`Dismiss update for ${notice.room}`}
                      className="shrink-0 text-ink-faint transition-colors hover:text-ink">
                      
                      <XIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </motion.li>);

            })}
          </AnimatePresence>
        </ul>

        <button
          type="button"
          onClick={onOpen}
          className="w-full border-t border-slate-100 py-2 text-center text-[12px] font-medium text-brand transition-colors hover:bg-brand-50">
          
          View all {hidden > 0 ? `(+${hidden} more)` : `(${visible.length})`}
        </button>
      </div>
    </div>);

}
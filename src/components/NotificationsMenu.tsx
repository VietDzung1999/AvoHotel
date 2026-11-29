import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon, UsersIcon, InfoIcon, ServerCogIcon, ReceiptTextIcon } from 'lucide-react';
import { useInspections } from '../contexts/InspectionContext';
import { noticeToneIcon, noticeToneStyles } from './inspections/InspectionNotifications';

type NotificationsMenuProps = {
  open: boolean;
  onClose: () => void;
  onOpenRoom: (room: string) => void;
};

const systemNotices = [
{
  id: 'sys-night-audit',
  icon: ServerCogIcon,
  title: 'Night audit scheduled',
  detail: 'Automatic night audit starts at 02:00. Close all cashier shifts before then.',
  time: '10:02 AM'
},
{
  id: 'sys-invoice',
  icon: ReceiptTextIcon,
  title: 'E-invoice sync completed',
  detail: '42 invoices transmitted to the tax authority without errors.',
  time: '09:41 AM'
},
{
  id: 'sys-release',
  icon: InfoIcon,
  title: 'Module update available',
  detail: 'House Keeping 2.4 adds checkout inspection tasks. Review in System Administration.',
  time: 'Yesterday'
}];


/** Bell popover: cross-team inspection updates first, then system-level messages. */
export function NotificationsMenu({ open, onClose, onOpenRoom }: NotificationsMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { foNotices, hkNotices, markNoticeRead } = useInspections();
  const inspectionNotices = [...foNotices, ...hkNotices];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open &&
      <>
          <div className="fixed inset-0 z-40" onClick={onClose} role="presentation" />
          <motion.div
          ref={panelRef}
          role="dialog"
          aria-label="Notifications"
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="absolute right-3 top-14 z-50 w-[22rem] overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-200 sm:right-6">
          
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
              <h2 className="text-sm font-semibold text-ink">Notifications</h2>
              <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                {inspectionNotices.length + systemNotices.length}
              </span>
              <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink">
              
                <XIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <div className="scroll-hairline max-h-[26rem] overflow-y-auto">
              <p className="px-4 pt-3 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                Checkout inspections
              </p>
              {inspectionNotices.length === 0 ?
            <p className="px-4 py-3 text-[12px] text-ink-muted">No inspection updates right now.</p> :

            <ul className="mt-1 divide-y divide-slate-100">
                  {inspectionNotices.map((notice) => {
                const tone = noticeToneStyles[notice.tone];
                const Icon = noticeToneIcon[notice.tone];
                return (
                  <li key={notice.id}>
                        <button
                      type="button"
                      onClick={() => {
                        markNoticeRead(notice.id);
                        onOpenRoom(notice.roomNumber);
                      }}
                      className="flex w-full items-start gap-2 px-4 py-2.5 text-left transition-colors hover:bg-slate-50">
                      
                        <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${tone.icon}`} strokeWidth={1.8} aria-hidden="true" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-[12px] font-semibold text-ink">{notice.room}</span>
                            {notice.rooms.length > 1 &&
                          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-brand-50 px-1 text-[10px] font-semibold text-brand">
                                <UsersIcon className="h-2.5 w-2.5" strokeWidth={2.4} aria-hidden="true" />
                                {notice.rooms.length}
                              </span>
                          }
                            <span
                            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${tone.chip}`}>
                            
                              {notice.status}
                            </span>
                          </div>
                          <p className="truncate text-[11px] text-ink-muted">
                            {notice.subtitle} · {notice.detail}
                          </p>
                        </div>
                        <span className="shrink-0 text-[10px] tabular-nums text-ink-faint">{notice.time}</span>
                        </button>
                      </li>);

              })}
                </ul>
            }

              <p className="border-t border-slate-100 px-4 pt-3 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                System
              </p>
              <ul className="mt-1 divide-y divide-slate-100 pb-2">
                {systemNotices.map((notice) =>
              <li key={notice.id} className="flex items-start gap-2 px-4 py-2.5">
                    <notice.icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.7} aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold text-ink">{notice.title}</p>
                      <p className="text-[11px] text-ink-muted">{notice.detail}</p>
                    </div>
                    <span className="shrink-0 text-[10px] tabular-nums text-ink-faint">{notice.time}</span>
                  </li>
              )}
              </ul>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}
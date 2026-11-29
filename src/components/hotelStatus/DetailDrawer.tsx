import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';

type DetailDrawerProps = {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

/** Right-side drawer that sits below the top nav — shared by Hotel Status drill-downs. */
export function DetailDrawer({ title, subtitle, actions, onClose, children, footer }: DetailDrawerProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-x-0 bottom-0 top-[104px] z-40 flex justify-end xl:top-16">
      <motion.button
        type="button"
        aria-label="Close detail"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }} />
      
      <motion.aside
        role="dialog"
        aria-label={title}
        className="relative flex h-full w-full max-w-[1100px] flex-col bg-white shadow-2xl lg:w-[78%]"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}>
        
        <header className="flex shrink-0 items-start gap-3 border-b border-brand-100 bg-brand-50 px-4 py-3">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[16px] font-bold text-ink">{title}</h2>
            <p className="truncate text-[12px] text-ink-muted">{subtitle}</p>
          </div>
          {actions}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
            
            <XIcon className="h-4 w-4" />
          </button>
        </header>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        {footer}
      </motion.aside>
    </div>);

}

type PagerProps = {page: number;pageSize: number;total: number;onPage: (page: number) => void;};

export function Pager({ page, pageSize, total, onPage }: PagerProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  return (
    <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-2.5">
      <p className="text-[12px] text-ink-muted">
        Page <span className="font-semibold text-ink">{page}</span> | Rows{' '}
        <span className="font-semibold tabular-nums text-ink">
          {from} - {to}
        </span>{' '}
        of <span className="font-semibold tabular-nums text-ink">{total}</span>
      </p>
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => onPage(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-ink transition-colors hover:border-brand-300 disabled:opacity-40">
          
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onPage(page + 1)}
          disabled={page >= pages}
          aria-label="Next page"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-brand transition-colors hover:border-brand-300 disabled:opacity-40">
          
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
    </footer>);

}

/** Table shell: sticky header, only the body scrolls. */
export function DrawerTable({ head, children }: {head: string[];children: React.ReactNode;}) {
  return (
    <div className="scroll-thin min-h-0 flex-1 overflow-auto">
      <table className="w-full min-w-[880px] text-[12px]">
        <thead className="sticky top-0 z-10 bg-brand-100 text-brand-700">
          <tr>
            {head.map((label) =>
            <th key={label} scope="col" className="whitespace-nowrap px-3 py-2 text-left font-semibold">
                {label}
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">{children}</tbody>
      </table>
    </div>);

}
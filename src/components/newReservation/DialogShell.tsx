import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { XIcon } from 'lucide-react';

type DialogShellProps = {
  title: string;
  subtitle?: React.ReactNode;
  width?: string;
  /** Fixed height so split views and long tables scroll inside the dialog. */
  tall?: boolean;
  bodyClassName?: string;
  footer: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
};

/** Clean centered dialog with a pinned header and action footer. */
export function DialogShell({
  title,
  subtitle,
  width = 'max-w-3xl',
  tall = false,
  bodyClassName = 'scroll-thin overflow-y-auto',
  footer,
  onClose,
  children
}: DialogShellProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!panelRef.current?.contains(document.activeElement)) panelRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // Let an open calendar popover close first.
      if (document.querySelector('[role="dialog"][aria-label$=" calendar"]')) return;
      closeRef.current();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
        aria-hidden="true" />
      
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.97, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 6 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative flex w-full ${width} flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl focus:outline-none ${
        tall ? 'h-[min(800px,calc(100vh-1rem))] sm:h-[min(800px,calc(100vh-2rem))]' : 'max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2rem)]'}`
        }>
        
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-5 py-3">
          <div className="min-w-0">
            <h2 className="truncate text-[15px] font-semibold text-ink">{title}</h2>
            {subtitle && <div className="mt-0.5 text-[12px] text-ink-muted">{subtitle}</div>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
            
            <XIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className={`min-h-0 flex-1 ${bodyClassName}`}>{children}</div>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3">
          {footer}
        </footer>
      </motion.div>
    </div>);

}
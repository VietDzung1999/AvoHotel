import React from 'react';
import { motion } from 'framer-motion';
import { XIcon } from 'lucide-react';

type ModalShellProps = {
  label: string;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  width?: string;
  footer?: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
};

/** Centered dialog used by the reservation panel popups. */
export function ModalShell({
  label,
  title,
  subtitle,
  badge,
  width = 'max-w-3xl',
  footer,
  onClose,
  children
}: ModalShellProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
        aria-hidden="true" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative flex max-h-full w-full ${width} flex-col overflow-hidden rounded-2xl bg-white shadow-2xl`}>
        
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-brand-50 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            {badge}
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-700">{label}</p>
              <h2 className="truncate text-lg font-bold leading-tight text-ink">{title}</h2>
              {subtitle && <p className="truncate text-xs text-ink-muted">{subtitle}</p>}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="shrink-0 rounded-lg bg-white/70 p-1.5 text-ink-muted transition-colors duration-150 ease-out hover:bg-white hover:text-ink">
            
            <XIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto">{children}</div>

        {footer &&
        <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-slate-200 bg-white px-5 py-3">
            {footer}
          </footer>
        }
      </motion.div>
    </div>);

}
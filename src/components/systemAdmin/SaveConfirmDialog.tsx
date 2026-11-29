import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangleIcon, SaveIcon } from 'lucide-react';

type SaveConfirmDialogProps = {
  open: boolean;
  saving: boolean;
  enabledCount: number;
  totalCount: number;
  turningOn: string[];
  turningOff: string[];
  onCancel: () => void;
  onConfirm: () => void;
};

export function SaveConfirmDialog({
  open,
  saving,
  enabledCount,
  totalCount,
  turningOn,
  turningOff,
  onCancel,
  onConfirm
}: SaveConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, saving, onCancel]);

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
          className="absolute inset-0 bg-ink/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => !saving && onCancel()} />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="save-confirm-title"
          className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200"
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}>
          
            <div className="flex items-start gap-3 px-5 pt-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 ring-1 ring-amber-100">
                <AlertTriangleIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="save-confirm-title" className="text-base font-semibold text-ink">
                  Apply feature changes?
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Disabled features are hidden for every user of this property, effective immediately.
                </p>
              </div>
            </div>

            <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-brand-50 p-3 ring-1 ring-brand-100">
                <p className="text-[11px] font-medium uppercase tracking-wide text-brand">Enabling</p>
                <p className="mt-0.5 text-xl font-semibold tabular-nums text-brand">{turningOn.length}</p>
              </div>
              <div className="rounded-xl bg-rose-50 p-3 ring-1 ring-rose-100">
                <p className="text-[11px] font-medium uppercase tracking-wide text-rose-500">Disabling</p>
                <p className="mt-0.5 text-xl font-semibold tabular-nums text-rose-500">{turningOff.length}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">Enabled</p>
                <p className="mt-0.5 text-xl font-semibold tabular-nums text-ink">
                  {enabledCount}
                  <span className="text-sm font-normal text-ink-faint">/{totalCount}</span>
                </p>
              </div>
            </div>

            {(turningOn.length > 0 || turningOff.length > 0) &&
          <dl className="mx-5 mt-3 space-y-1.5 text-xs">
                {turningOn.length > 0 &&
            <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-brand">On:</dt>
                    <dd className="min-w-0 truncate text-ink-muted">{turningOn.join(', ')}</dd>
                  </div>
            }
                {turningOff.length > 0 &&
            <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-rose-500">Off:</dt>
                    <dd className="min-w-0 truncate text-ink-muted">{turningOff.join(', ')}</dd>
                  </div>
            }
              </dl>
          }

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3">
              <button
              type="button"
              onClick={onCancel}
              disabled={saving}
              className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-medium text-ink transition-colors hover:bg-slate-50 disabled:opacity-50">
              
                Keep editing
              </button>
              <button
              type="button"
              onClick={onConfirm}
              disabled={saving}
              className="flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-60">
              
                <SaveIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                {saving ? 'Saving…' : 'Confirm & Save'}
              </button>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}
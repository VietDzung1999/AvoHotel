import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertTriangleIcon, CheckCircle2Icon, InfoIcon, OctagonXIcon, HelpCircleIcon } from 'lucide-react';

/**
 * Shared confirm / alert dialog – replaces window.confirm / window.alert.
 *
 * Usage:
 *   const confirm = useConfirm();
 *   if (await confirm({ title: 'Check out?', description: 'Room 203', tone: 'warning' })) { ... }
 *
 *   const alert = useAlert();
 *   await alert({ title: 'Done', tone: 'success' });
 */

export type DialogTone = 'info' | 'success' | 'warning' | 'danger' | 'question';

export type ConfirmOptions = {
  title: string;
  description?: React.ReactNode;
  tone?: DialogTone;
  confirmText?: string;
  cancelText?: string;
  /** Hide the cancel button (alert mode). */
  hideCancel?: boolean;
};

type Pending = ConfirmOptions & { resolve: (ok: boolean) => void };

const ConfirmContext = createContext<((o: ConfirmOptions) => Promise<boolean>) | null>(null);

const toneStyles: Record<DialogTone, { icon: React.ComponentType<{ className?: string }>; ring: string; btn: string }> = {
  info: { icon: InfoIcon, ring: 'bg-sky-50 text-sky-600', btn: 'bg-brand hover:bg-brand-600' },
  question: { icon: HelpCircleIcon, ring: 'bg-brand-50 text-brand', btn: 'bg-brand hover:bg-brand-600' },
  success: { icon: CheckCircle2Icon, ring: 'bg-green-50 text-green-600', btn: 'bg-green-600 hover:bg-green-700' },
  warning: { icon: AlertTriangleIcon, ring: 'bg-amber-50 text-amber-600', btn: 'bg-amber-500 hover:bg-amber-600' },
  danger: { icon: OctagonXIcon, ring: 'bg-red-50 text-red-600', btn: 'bg-red-600 hover:bg-red-700' },
};

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [pending, setPending] = useState<Pending | null>(null);
  const confirmBtn = useRef<HTMLButtonElement>(null);

  const confirm = useCallback(
    (o: ConfirmOptions) => new Promise<boolean>((resolve) => setPending({ ...o, resolve })),
    []
  );

  const close = (ok: boolean) => {
    pending?.resolve(ok);
    setPending(null);
  };

  useEffect(() => {
    if (!pending) return;
    confirmBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending]);

  const tone = toneStyles[pending?.tone ?? 'question'];
  const Icon = tone.icon;

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {pending && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4"
          onMouseDown={() => close(false)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <span className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${tone.ring}`}>
              <Icon className="h-7 w-7" />
            </span>
            <h3 className="text-lg font-semibold text-ink">{pending.title}</h3>
            {pending.description && <div className="mt-1.5 text-sm text-ink-muted">{pending.description}</div>}
            <div className="mt-6 flex justify-center gap-2">
              {!pending.hideCancel && (
                <button
                  onClick={() => close(false)}
                  className="min-w-[96px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-slate-50"
                >
                  {pending.cancelText ?? 'Cancel'}
                </button>
              )}
              <button
                ref={confirmBtn}
                onClick={() => close(true)}
                className={`min-w-[96px] rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm ${tone.btn}`}
              >
                {pending.confirmText ?? (pending.hideCancel ? 'OK' : 'Confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error('useConfirm must be used inside <ConfirmProvider>');
  return ctx;
}

export function useAlert() {
  const confirm = useConfirm();
  return useCallback(
    (o: Omit<ConfirmOptions, 'hideCancel' | 'cancelText'>) => confirm({ tone: 'info', ...o, hideCancel: true }).then(() => undefined),
    [confirm]
  );
}

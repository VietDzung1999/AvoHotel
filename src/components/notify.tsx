import React from 'react';
import { toast } from 'sonner';
import { CheckCircle2Icon, AlertCircleIcon, XIcon } from 'lucide-react';

type NotifyOptions = {
  title: string;
  description?: string;
};

function Card({
  title,
  description,
  tone,
  onDismiss
}: NotifyOptions & {tone: 'success' | 'error';onDismiss: () => void;}) {
  const Icon = tone === 'success' ? CheckCircle2Icon : AlertCircleIcon;
  return (
    <div
      role="status"
      className={`flex w-[22rem] max-w-[calc(100vw-2rem)] items-start gap-3 rounded-2xl border bg-white p-3 shadow-xl ${
      tone === 'success' ? 'border-brand-100' : 'border-rose-100'}`
      }>
      
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
        tone === 'success' ? 'bg-brand-50 text-brand' : 'bg-rose-50 text-rose-500'}`
        }>
        
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-ink">{title}</p>
        {description && <p className="mt-0.5 text-xs leading-snug text-ink-muted">{description}</p>}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink">
        
        <XIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>);

}

/** Branded toasts, so every screen reports success and failure the same way. */
export const notify = {
  success({ title, description }: NotifyOptions) {
    toast.custom((id) =>
    <Card title={title} description={description} tone="success" onDismiss={() => toast.dismiss(id)} />
    );
  },
  error({ title, description }: NotifyOptions) {
    toast.custom(
      (id) => <Card title={title} description={description} tone="error" onDismiss={() => toast.dismiss(id)} />,
      { duration: 6000 }
    );
  }
};
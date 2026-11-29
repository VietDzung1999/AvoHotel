import React from 'react';

type SectionCardProps = {
  title: string;
  meta?: React.ReactNode;
  /** Raw controls rendered on the header row, keeping filters out of the body. */
  actions?: React.ReactNode;
  /** Rendered above the scrollable body, e.g. filter rows. */
  toolbar?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** Shared shell for the HK posting panels so every section header reads the same. */
export function SectionCard({ title, meta, actions, toolbar, footer, className = '', children }: SectionCardProps) {
  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-300 bg-white ${className}`}>
      
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <h2 className="text-[13px] font-semibold text-ink">{title}</h2>
        {meta &&
        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-ink-muted ring-1 ring-slate-200">
            {meta}
          </span>
        }
        {actions}
      </header>
      {toolbar}
      {children}
      {footer &&
      <footer className="flex flex-wrap items-center gap-2 border-t border-slate-200 px-3 py-2">{footer}</footer>
      }
    </section>);

}
import React from "react";
import { ChevronRightIcon, BoxIcon } from "lucide-react";
type PanelProps = {
  title: string;
  subtitle?: string;
  icon?: BoxIcon;
  iconTone?: string;
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** Section shell shared by every Hotel Status block — same bordered card as the other PMS screens. */
export function Panel({
  title,
  subtitle,
  icon: Icon,
  iconTone = 'bg-brand-50 text-brand',
  aside,
  className = '',
  children
}: PanelProps) {
  return <section className={`flex h-full min-w-0 flex-col rounded-xl border border-slate-200 bg-white ${className}`}>
      <header className="flex items-center justify-between gap-3 px-3 pb-2 pt-2.5">
        <div className="flex min-w-0 items-center gap-2">
          {Icon && <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${iconTone}`}>
              <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </span>}
          <div className="min-w-0">
            <h2 className="text-[14px] font-bold leading-tight text-brand-700">{title}</h2>
            {subtitle && <p className="truncate text-[11px] text-ink-muted">{subtitle}</p>}
          </div>
        </div>
        {aside}
      </header>
      <div className="min-w-0 flex-1 px-3 pb-3">{children}</div>
    </section>;
}
export function CountPill({
  children


}: {children: React.ReactNode;}) {
  return <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">{children}</span>;
}

/** Small row icon tile used beside every figure label. */
export function RowIcon({
  icon: Icon,
  tone



}: {icon: BoxIcon;tone: string;}) {
  return <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${tone}`}>
      <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
    </span>;
}
type LinkCountProps = {
  value: number | string;
  label: string;
  onClick: () => void;
  size?: 'sm' | 'lg';
};

/**
 * The single "this opens a room list" affordance on the page: brand-coloured pill,
 * dotted underline and a chevron. Every drill-down figure uses it, nothing else does.
 */
export function LinkCount({
  value,
  label,
  onClick,
  size = 'sm'
}: LinkCountProps) {
  return <button type="button" onClick={onClick} title={`View rooms — ${label}`} aria-label={`View ${value} rooms — ${label}`} className={`group inline-flex items-center justify-end gap-0.5 rounded-md bg-brand-50 font-bold tabular-nums text-brand-700 ring-1 ring-brand-100 transition-colors duration-150 ease-out hover:bg-brand hover:text-white hover:ring-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${size === 'lg' ? 'min-w-[4rem] px-2.5 py-1 text-[18px]' : 'min-w-[3.25rem] py-0.5 pl-2 pr-1 text-[12.5px]'}`}>
      <span className="underline decoration-brand-300 decoration-dotted underline-offset-[3px] group-hover:decoration-white/70">
        {value}
      </span>
      <ChevronRightIcon className={size === 'lg' ? 'h-4 w-4' : 'h-3.5 w-3.5'} strokeWidth={2.4} aria-hidden="true" />
    </button>;
}

/** Legend explaining the drill-down affordance, shown once in the page header. */
export function LinkHint() {
  return <span className="inline-flex items-center gap-1.5 text-[11.5px] text-ink-muted">
      <span className="inline-flex items-center rounded bg-brand-50 py-px pl-1.5 pr-0.5 text-[11px] font-bold text-brand-700 ring-1 ring-brand-100">
        <span className="underline decoration-dotted underline-offset-2">12</span>
        <ChevronRightIcon className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
      </span>
      opens the room list
    </span>;
}
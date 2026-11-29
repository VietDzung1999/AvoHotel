import React from 'react';
import { CheckIcon, ChevronDownIcon, MinusIcon, PlusIcon } from 'lucide-react';

/** Shared dense controls for the New Reservation workflow. */

export const controlClass =
'w-full rounded-lg border bg-white px-2.5 text-[13px] text-ink placeholder:text-ink-faint transition-colors duration-150 ease-out focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-ink-muted read-only:bg-slate-50';

export function borderFor(invalid?: boolean) {
  return invalid ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200';
}

export const primaryButton =
'inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white transition-colors duration-150 ease-out hover:bg-ink/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:bg-slate-300';

export const secondaryButton =
'inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-ink transition-colors duration-150 ease-out hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200';

export const iconButton =
'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent';

export function CodeBadge({ code, className = '' }: {code: string;className?: string;}) {
  return (
    <span
      className={`inline-flex h-5 shrink-0 items-center justify-center rounded bg-brand-50 px-1.5 font-mono text-[11px] font-semibold text-brand-700 ${className}`}>
      
      {code}
    </span>);

}

export function Field({
  label,
  required,
  error,
  htmlFor,
  className = '',
  children







}: {label: string;required?: boolean;error?: string;htmlFor?: string;className?: string;children: React.ReactNode;}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={htmlFor} className="mb-1 flex items-center gap-0.5 text-[11px] font-medium text-ink-muted">
        {label}
        {required &&
        <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        }
      </label>
      {children}
      {error && <p className="mt-1 text-[11px] text-rose-600">{error}</p>}
    </div>);

}

type TextInputProps = React.InputHTMLAttributes<HTMLInputElement> & {invalid?: boolean;};

export function TextInput({ invalid, className = '', ...props }: TextInputProps) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={`h-9 ${controlClass} ${borderFor(invalid)} ${className}`} />);


}

type SelectInputProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  invalid?: boolean;
  leading?: React.ReactNode;
  dense?: boolean;
};

export function SelectInput({ invalid, leading, dense, className = '', children, ...props }: SelectInputProps) {
  return (
    <div className={`relative ${className}`}>
      {leading &&
      <span className="pointer-events-none absolute left-2.5 top-1/2 flex -translate-y-1/2 items-center">
          {leading}
        </span>
      }
      <select
        {...props}
        aria-invalid={invalid || undefined}
        className={`${dense ? 'h-8' : 'h-9'} appearance-none pr-7 ${controlClass} ${borderFor(invalid)} ${
        leading ? 'pl-6' : ''}`
        }>
        
        {children}
      </select>
      <ChevronDownIcon
        className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
        aria-hidden="true" />
      
    </div>);

}

export function Stepper({
  value,
  onChange,
  min = 0,
  max = 99,
  label,
  dense







}: {value: number;onChange: (value: number) => void;min?: number;max?: number;label: string;dense?: boolean;}) {
  const clamp = (next: number) => Math.min(max, Math.max(min, next));
  const height = dense ? 'h-8' : 'h-9';
  return (
    <div className={`inline-flex ${height} items-center rounded-lg border border-slate-200 bg-white`}>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(clamp(value - 1))}
        className={`flex ${height} w-8 items-center justify-center rounded-l-lg text-ink-muted transition-colors duration-150 ease-out hover:bg-slate-50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`}>
        
        <MinusIcon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <input
        aria-label={label}
        inputMode="numeric"
        value={value}
        onChange={(event) => {
          const parsed = parseInt(event.target.value.replace(/\D/g, ''), 10);
          onChange(clamp(Number.isNaN(parsed) ? min : parsed));
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowUp') {
            event.preventDefault();
            onChange(clamp(value + 1));
          }
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            onChange(clamp(value - 1));
          }
        }}
        className="w-8 bg-transparent text-center text-[13px] font-semibold tabular-nums text-ink focus:outline-none" />
      
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(clamp(value + 1))}
        className={`flex ${height} w-8 items-center justify-center rounded-r-lg text-ink-muted transition-colors duration-150 ease-out hover:bg-slate-50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`}>
        
        <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>);

}

export function PillToggle({
  label,
  checked,
  onChange




}: {label: string;checked: boolean;onChange: () => void;}) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={onChange}
      className={`inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[12px] font-medium transition-colors duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 ${
      checked ?
      'border-brand-200 bg-brand-50 text-brand-700' :
      'border-slate-200 bg-white text-ink-muted hover:border-slate-300 hover:text-ink'}`
      }>
      
      {checked && <CheckIcon className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />}
      {label}
    </button>);

}

export function Switch({
  checked,
  onChange,
  label




}: {checked: boolean;onChange: () => void;label: string;}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 focus-visible:ring-offset-1 ${
      checked ? 'bg-brand' : 'bg-slate-300'}`
      }>
      
      <span
        aria-hidden="true"
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-150 ease-out ${
        checked ? 'translate-x-[18px]' : 'translate-x-0.5'}`
        } />
      
    </button>);

}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  dense






}: {options: {value: T;label: React.ReactNode;}[];value: T;onChange: (value: T) => void;ariaLabel: string;dense?: boolean;}) {
  return (
    <div role="group" aria-label={ariaLabel} className="inline-flex shrink-0 rounded-lg bg-slate-100 p-0.5">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`inline-flex ${dense ? 'h-7' : 'h-8'} items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-[12px] font-medium transition-colors duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 ${
            active ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
            }>
            
            {option.label}
          </button>);

      })}
    </div>);

}

export function Card({
  title,
  icon: Icon,
  meta,
  actions,
  bodyClassName = 'p-4',
  children







}: {title: string;icon?: React.ComponentType<{className?: string;strokeWidth?: number;}>;meta?: React.ReactNode;actions?: React.ReactNode;bodyClassName?: string;children: React.ReactNode;}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <header className="flex min-h-[44px] items-center justify-between gap-3 border-b border-slate-100 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          {Icon && <Icon className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.8} aria-hidden="true" />}
          <h2 className="truncate text-[13px] font-semibold text-ink">{title}</h2>
          {meta}
        </div>
        {actions}
      </header>
      <div className={bodyClassName}>{children}</div>
    </section>);

}
import React from 'react';
import { CheckIcon } from 'lucide-react';
import { Combobox } from './Combobox';

type BaseProps = {
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
};

const controlClass =
'w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100';

export function FieldLabel({ label, required, hint }: Omit<BaseProps, 'className'>) {
  return (
    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
      {label}
      {required && <span className="ml-1 text-rose-500">*</span>}
      {hint && <span className="ml-2 normal-case tracking-normal text-ink-faint">{hint}</span>}
    </span>);

}

type TextFieldProps = BaseProps & {
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  readOnly?: boolean;
};

export function TextField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
  hint,
  readOnly,
  className = ''
}: TextFieldProps) {
  return (
    <label className={`block ${className}`}>
      <FieldLabel label={label} required={required} hint={hint} />
      <input
        type={type}
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`h-10 ${controlClass} ${readOnly ? 'cursor-not-allowed bg-slate-50 text-ink-muted' : ''}`} />
      
    </label>);

}

type SelectFieldProps = BaseProps & {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
};

/** Searchable select: type to narrow the configured list, click to pick. */
export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select or search',
  required,
  hint,
  className = ''
}: SelectFieldProps) {
  return (
    <div className={`block ${className}`}>
      <FieldLabel label={label} required={required} hint={hint} />
      <Combobox
        value={value}
        onChange={onChange}
        options={options}
        placeholder={placeholder}
        ariaLabel={label}
        inputClassName={`h-10 ${controlClass}`} />
      
    </div>);

}

type TextAreaFieldProps = BaseProps & {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
};

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  hint,
  className = ''
}: TextAreaFieldProps) {
  return (
    <label className={`block ${className}`}>
      <FieldLabel label={label} hint={hint} />
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`py-2.5 ${controlClass}`} />
      
    </label>);

}

export function FormSection({
  title,
  description,
  icon: Icon,
  actions,
  className = '',
  bodyClassName = 'p-3 sm:p-4',
  headerClassName = 'border-slate-100 bg-slate-50/60',
  children









}: {title: string;description?: string;icon?: React.ComponentType<{className?: string;}>;actions?: React.ReactNode;className?: string;bodyClassName?: string;headerClassName?: string;children: React.ReactNode;}) {
  return (
    <section className={`flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white ${className}`}>
      <header
        className={`flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 sm:px-3.5 ${headerClassName}`}>
        
        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />}
          <div>
            <h3 className="text-sm font-bold leading-tight text-ink">{title}</h3>
            {description && <p className="text-[11px] leading-tight text-ink-muted">{description}</p>}
          </div>
        </div>
        {actions}
      </header>
      <div className={`flex-1 ${bodyClassName}`}>{children}</div>
    </section>);

}

export function CheckboxField({
  label,
  checked,
  onChange




}: {label: string;checked: boolean;onChange: (checked: boolean) => void;}) {
  return (
    <label
      className={`flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors ${
      checked ? 'border-brand-200 bg-brand-50 text-brand' : 'border-slate-200 text-ink hover:border-brand-200'}`
      }>
      
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only" />
      
      <span
        aria-hidden="true"
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-200 ${
        checked ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white'}`
        }>
        
        {checked && <CheckIcon className="h-3 w-3" aria-hidden="true" />}
      </span>
      {label}
    </label>);

}
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import { ChevronDownIcon, CopyIcon, EyeIcon, EyeOffIcon, HelpCircleIcon } from 'lucide-react';
import { isEmptyValue } from '../../data/guestProfiles';

type SectionProps = {
  title: string;
  icon: typeof HelpCircleIcon;
  children: React.ReactNode;
  aside?: React.ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
  /** Keeps the section open regardless of user toggle (edit mode). */
  forceOpen?: boolean;
};

/** Bordered block with a grey title bar; optionally collapsible. */
export function ProfileSection({ title, icon: Icon, children, aside, collapsible, defaultOpen = true, forceOpen }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const isOpen = forceOpen || !collapsible || open;

  const heading =
  <>
      <Icon className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2.2} aria-hidden="true" />
      <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-ink-muted">{title}</h3>
      <span className="ml-auto flex items-center gap-2">
        {aside}
        {collapsible && !forceOpen &&
      <ChevronDownIcon
        className={`h-4 w-4 text-ink-faint transition-transform duration-200 ease-out ${isOpen ? 'rotate-180' : ''}`}
        aria-hidden="true" />

      }
      </span>
    </>;


  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      {collapsible && !forceOpen ?
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={isOpen}
        className={`flex w-full items-center gap-2 bg-slate-50 px-3 py-1.5 text-left transition-colors duration-150 hover:bg-slate-100 ${
        isOpen ? 'border-b border-slate-200' : ''}`
        }>
        
          {heading}
        </button> :

      <header className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-1.5">{heading}</header>
      }
      <AnimatePresence initial={false}>
        {isOpen &&
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden">
          
            <div className="px-3 py-2.5">{children}</div>
          </motion.div>
        }
      </AnimatePresence>
    </section>);

}

type FieldProps = {
  label: string;
  value: string;
  editing: boolean;
  hint?: boolean;
  icon?: typeof HelpCircleIcon;
  span?: 1 | 2 | 3;
  tone?: string;
  multiline?: boolean;
  /** tel: / mailto: link in read mode. */
  href?: string;
  copyable?: boolean;
  /** Shows only the last 4 characters until revealed. */
  masked?: boolean;
};

const spanClass = { 1: '', 2: 'sm:col-span-2', 3: 'sm:col-span-3' };

const maskValue = (value: string) => `•••• ${value.replace(/\s/g, '').slice(-4)}`;

/** Read mode shows label over value (no input chrome); edit mode swaps the value for an input. */
export function Field({ label, value, editing, hint, icon: Icon, span = 1, tone, multiline, href, copyable, masked }: FieldProps) {
  const [revealed, setRevealed] = useState(false);
  const empty = isEmptyValue(value);
  const id = `gp-${label.replace(/[^a-z0-9]/gi, '').toLowerCase()}`;
  const shown = masked && !revealed ? maskValue(value) : value;
  const textClass = `${multiline ? 'whitespace-pre-line' : 'truncate'} ${empty ? 'text-ink-faint' : tone ?? 'font-medium text-ink'}`;

  return (
    <div className={`min-w-0 ${spanClass[span]}`}>
      <label htmlFor={id} className="flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">
        {label}
        {hint && <HelpCircleIcon className="h-3 w-3" aria-hidden="true" />}
      </label>
      {editing ?
      multiline ?
      <textarea
        id={id}
        name={id}
        defaultValue={empty ? '' : value}
        rows={3}
        className="mt-1 w-full resize-none rounded-md border border-slate-300 bg-white px-2 py-1.5 text-[12.5px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" /> :


      <input
        id={id}
        name={id}
        defaultValue={empty ? '' : value}
        className="mt-1 h-8 w-full rounded-md border border-slate-300 bg-white px-2 text-[12.5px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" /> :



      <div id={id} className="group/field mt-0.5 flex min-w-0 items-center gap-1.5 text-[12.5px]">
          {Icon && !empty && <Icon className="h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />}
          {href && !empty ?
        <a href={href} className="truncate font-medium text-brand-700 underline-offset-2 hover:underline" title={value}>
              {value}
            </a> :

        <span className={`${textClass} ${masked && !empty ? 'tabular-nums tracking-wide' : ''}`} title={empty || masked ? undefined : value}>
              {empty ? '—' : shown}
            </span>
        }
          {masked && !empty &&
        <button
          type="button"
          onClick={() => setRevealed((current) => !current)}
          aria-label={revealed ? `Hide ${label}` : `Show ${label}`}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink">
          
              {revealed ? <EyeOffIcon className="h-3.5 w-3.5" aria-hidden="true" /> : <EyeIcon className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
        }
          {copyable && !empty &&
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(value);
            toast.success(`${label} copied`);
          }}
          aria-label={`Copy ${label}`}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-ink-faint opacity-60 transition-[opacity,color,background-color] hover:bg-slate-100 hover:text-ink group-hover/field:opacity-100">
          
              <CopyIcon className="h-3 w-3" aria-hidden="true" />
            </button>
        }
        </div>
      }
    </div>);

}

export function FieldGrid({ children, cols = 2 }: {children: React.ReactNode;cols?: 2 | 3;}) {
  return <div className={`grid grid-cols-1 gap-x-4 gap-y-2.5 ${cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>{children}</div>;
}
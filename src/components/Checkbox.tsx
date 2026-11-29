import React from 'react';
import { CheckIcon } from 'lucide-react';

export type CheckboxTone = 'brand' | 'rose' | 'violet';

const toneClasses: Record<CheckboxTone, {checked: string;hover: string;ring: string;}> = {
  brand: { checked: 'border-brand bg-brand', hover: 'hover:border-brand-300', ring: 'focus-visible:ring-brand-200' },
  rose: { checked: 'border-rose-600 bg-rose-600', hover: 'hover:border-rose-300', ring: 'focus-visible:ring-rose-200' },
  violet: {
    checked: 'border-violet-600 bg-violet-600',
    hover: 'hover:border-violet-300',
    ring: 'focus-visible:ring-violet-200'
  }
};

type CheckboxProps = {
  checked: boolean;
  label: string;
  disabled?: boolean;
  /** Lets a dialog keep its selection colour consistent with the action being taken. */
  tone?: CheckboxTone;
  onChange: () => void;
  onClick?: (event: React.MouseEvent) => void;
};

/** Brand-styled checkbox used across list and table selection. */
export function Checkbox({ checked, label, disabled = false, tone = 'brand', onChange, onClick }: CheckboxProps) {
  const palette = toneClasses[tone];
  return (
    <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        onClick={onClick}
        aria-label={label}
        className={`peer h-4 w-4 appearance-none rounded border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${palette.ring} ${
        disabled ?
        'cursor-not-allowed border-slate-200 bg-slate-100' :
        checked ?
        `cursor-pointer ${palette.checked}` :
        `cursor-pointer border-slate-300 bg-white ${palette.hover}`}`
        } />
      
      {checked && !disabled &&
      <CheckIcon className="pointer-events-none absolute h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" />
      }
    </span>);

}
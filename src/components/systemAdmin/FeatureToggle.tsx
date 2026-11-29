import React from 'react';

type FeatureToggleProps = {
  checked: boolean;
  disabled?: boolean;
  label: string;
  size?: 'sm' | 'md';
  showLabel?: boolean;
  onChange: (value: boolean) => void;
};

export function FeatureToggle({
  checked,
  disabled = false,
  label,
  size = 'sm',
  showLabel = true,
  onChange
}: FeatureToggleProps) {
  const md = size === 'md';
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        md ? 'h-6 w-11' : 'h-5 w-9'} ${
        checked ? 'bg-brand' : 'bg-slate-300'}`}>
        
        <span
          className={`inline-block rounded-full bg-white shadow transition-transform ${
          md ? 'h-4 w-4' : 'h-3.5 w-3.5'} ${
          checked ? md ? 'translate-x-6' : 'translate-x-[1.15rem]' : 'translate-x-1'}`} />
        
      </button>
      {showLabel &&
      <span
        className={`w-7 text-left text-[11px] font-medium tabular-nums ${
        checked ? 'text-brand' : 'text-ink-faint'}`
        }>
        
          {checked ? 'ON' : 'OFF'}
        </span>
      }
    </div>);

}
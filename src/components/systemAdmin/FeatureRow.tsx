import React from 'react';
import { ModuleIcon } from '../moduleIcons';
import { FeatureToggle } from './FeatureToggle';

type FeatureRowProps = {
  icon: string;
  label: string;
  description: string;
  checked: boolean;
  compact?: boolean;
  onChange: (value: boolean) => void;
};

export function FeatureRow({ icon, label, description, checked, compact = false, onChange }: FeatureRowProps) {
  return (
    <li
      className={`flex items-center gap-3 border-b border-slate-100 py-2 last:border-b-0 ${
      compact ? 'pl-3 pr-2' : 'px-4'}`
      }>
      
      <span className={`shrink-0 ${checked ? 'text-brand-500' : 'text-ink-faint'}`}>
        <ModuleIcon name={icon} className="h-4 w-4" strokeWidth={1.4} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm ${checked ? 'text-ink' : 'text-ink-muted'}`}>{label}</span>
        {!compact && <span className="block truncate text-xs text-ink-faint">{description}</span>}
      </span>
      <FeatureToggle label={`${label} feature`} checked={checked} onChange={onChange} />
    </li>);

}
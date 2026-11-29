import React from 'react';
import { KeyboardIcon } from 'lucide-react';
import { useKeyboardShortcuts } from '../contexts/KeyboardShortcutsContext';

type StatusBarProps = {
  hotelDate: string;
  today: string;
  user: string;
  onOpenShortcuts?: () => void;
};

export function StatusBar({ hotelDate, today, user, onOpenShortcuts }: StatusBarProps) {
  const shortcuts = useKeyboardShortcuts();

  const handleOpenShortcuts = () => {
    if (onOpenShortcuts) {
      onOpenShortcuts();
    } else {
      shortcuts.setIsHelpOpen(true);
    }
  };

  return (
    <footer className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-ink-muted sm:px-6">
      <span>
        Hotel date: <strong className="font-semibold text-ink">{hotelDate}</strong>
      </span>
      <span className="text-slate-300" aria-hidden="true">
        |
      </span>
      <span>
        Today: <strong className="font-semibold text-ink">{today}</strong>
      </span>
      <span className="text-slate-300" aria-hidden="true">
        |
      </span>
      <span>
        User: <strong className="font-semibold text-ink">{user}</strong>
      </span>
      <span className="text-slate-300" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={handleOpenShortcuts}
        title="Keyboard shortcuts (Ctrl+Shift+?)"
        aria-label="Keyboard shortcuts"
        className="rounded p-1 text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand-200">
        
        <KeyboardIcon className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="ml-auto flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-ink-faint">
        Power by
        <span className="flex h-5 items-center justify-center rounded-md bg-brand-50 px-1.5 text-[9px] font-bold text-brand">
          AVO
        </span>
      </span>
    </footer>);

}
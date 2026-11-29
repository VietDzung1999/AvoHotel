import React from 'react';
import { X } from 'lucide-react';
import { useKeyboardShortcuts } from '../contexts/KeyboardShortcutsContext';

interface ShortcutKeyProps {
  keys: string[];
}

function ShortcutKeyBadge({ keys }: ShortcutKeyProps) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap justify-end">
      {keys.map((k, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <span className="text-slate-400 text-xs">/</span>}
          <kbd className="inline-flex items-center justify-center min-w-[28px] h-7 px-2.5 rounded-md border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-700 tracking-wider shadow-sm uppercase font-mono">
            {k}
          </kbd>
        </React.Fragment>
      ))}
    </div>
  );
}

export function KeyboardShortcutsModal() {
  const { isHelpOpen, setIsHelpOpen, singleCharEnabled, setSingleCharEnabled, activePage } =
    useKeyboardShortcuts();

  if (!isHelpOpen) return null;

  const globalShortcuts = [
    { label: 'Open "Hotel Status"', keys: ['CTRL+1', 'CMD+1', 'NUMPAD1'] },
    { label: 'Open "Opening" (Add new booking)', keys: ['CTRL+2', 'CMD+2', 'NUMPAD2'] },
    { label: 'Open "Search"', keys: ['CTRL+3', 'CMD+3', 'NUMPAD3'] },
    { label: 'Open "House Keeping"', keys: ['CTRL+4', 'CMD+4', 'NUMPAD4'] },
    { label: 'Open "Cashier"', keys: ['CTRL+5', 'CMD+5', 'NUMPAD5'] },
    { label: 'Open "Report"', keys: ['CTRL+6', 'CMD+6', 'NUMPAD6'] },
    { label: 'Open "Room Map"', keys: ['CTRL+7', 'CMD+7', 'NUMPAD7'] },
    { label: 'Open "Room Plan"', keys: ['CTRL+8', 'CMD+8', 'NUMPAD8'] },
    { label: 'Open "Night Audit"', keys: ['CTRL+9', 'CMD+9', 'NUMPAD9'] },
    { label: 'Open Keyboard Shortcuts Guide', keys: ['CTRL+SHIFT+/', 'CMD+SHIFT+/'] },
    { label: 'Open global search', keys: ['/'] },
    { label: 'Show shortcuts help', keys: ['CTRL', 'SHIFT', '?'] },
    { label: 'Open filters', keys: ['F'] },
  ];

  const currentPageShortcuts = [
    { label: 'New booking', key: 'N' },
    { label: 'Toggle room status panel', key: 'C' },
    { label: 'Open advanced filter', key: 'F' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={() => setIsHelpOpen(false)}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-100 overflow-hidden text-slate-800"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
          <h2 id="shortcuts-modal-title" className="text-xl font-bold text-slate-900 tracking-tight">
            All Keyboard Shortcuts
          </h2>
          <button
            type="button"
            onClick={() => setIsHelpOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Close shortcuts modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Active Page Bar & Toggle */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-100 bg-slate-50/60">
          <div className="text-[13px] font-medium text-slate-700">
            Active page: <span className="font-semibold text-slate-900 capitalize">{activePage || 'roommap'}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-slate-700">
              Single-character shortcuts
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={singleCharEnabled}
              onClick={() => setSingleCharEnabled(!singleCharEnabled)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                singleCharEnabled ? 'bg-sky-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  singleCharEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Content Body: Two columns layout */}
        <div className="flex-1 overflow-y-auto p-6 scroll-thin">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left Column: Global Shortcuts */}
            <div className="md:col-span-7 rounded-xl border border-slate-200/80 p-5 bg-white">
              <h3 className="text-sm font-bold text-slate-900 mb-4 tracking-tight">Global</h3>
              <div className="space-y-3.5">
                {globalShortcuts.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <ShortcutKeyBadge keys={item.keys} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Current Page Shortcuts */}
            <div className="md:col-span-5 rounded-xl border border-slate-200/80 p-5 bg-white">
              <h3 className="text-sm font-bold text-slate-900 mb-4 tracking-tight">Current Page</h3>
              <div className="space-y-4">
                {currentPageShortcuts.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <kbd className="inline-flex items-center justify-center min-w-[28px] h-7 px-2.5 rounded-md border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-700 tracking-wider shadow-sm uppercase font-mono">
                      {item.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PencilIcon, XIcon, PinIcon, PinOffIcon, CheckIcon } from 'lucide-react';
import { moduleGroups, quickMenuItems, type ModuleItem } from '../data/modules';
import { ModuleIcon } from './moduleIcons';
import type { AppView } from './TopNav';

type ModulesMenuProps = {
  open: boolean;
  activeView: AppView;
  pinned: string[];
  onTogglePin: (label: string) => void;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
};

export function ModulesMenu({ open, activeView, pinned, onTogglePin, onClose, onNavigate }: ModulesMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    panelRef.current?.focus();
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setEditing(false);
  }, [open]);

  const handleSelect = (item: ModuleItem) => {
    if (editing) {
      onTogglePin(item.label);
      return;
    }
    if (item.view) onNavigate(item.view);
    onClose();
  };

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
          <motion.div
          className="absolute inset-0 bg-ink/25"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose} />
        

          <motion.div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="All modules"
          className="relative m-2 flex max-h-[calc(100%-1rem)] w-full max-w-[46rem] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 focus:outline-none sm:m-3 sm:max-h-[calc(100%-1.5rem)]"
          initial={{ opacity: 0, x: 28, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 28, scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}>
          
            <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-2 pt-4 sm:px-6">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold tracking-tight text-ink">Menu</h2>
                {editing &&
              <p className="text-xs text-ink-muted">
                    Pin modules to show them on the top navigation · {pinned.length} pinned
                  </p>
              }
              </div>
              <button
              type="button"
              onClick={() => setEditing((value) => !value)}
              aria-pressed={editing}
              aria-label={editing ? 'Finish editing pinned modules' : 'Edit pinned modules'}
              className={`flex h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium ring-1 transition-colors ${
              editing ?
              'bg-brand text-white ring-brand' :
              'text-brand ring-brand-200 hover:bg-brand-50'}`
              }>
              
                {editing ?
              <>
                    <CheckIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    Done
                  </> :

              <PencilIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              }
              </button>
            </div>

            <div className="grid min-h-0 flex-1 gap-4 overflow-hidden px-4 pb-4 sm:px-6 sm:pb-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
              <div className="scroll-hairline min-h-0 overflow-y-auto pr-1">
                {moduleGroups.map((group) =>
              <section key={group.title} className="mb-4 last:mb-0">
                    <h3 className="px-1 pb-1.5 text-[13px] font-semibold text-ink-muted">{group.title}</h3>
                    <ul className="divide-y divide-slate-100">
                      {group.items.map((item) => {
                    const active = item.view === activeView;
                    const isPinned = pinned.includes(item.label);
                    return (
                      <li key={`${group.title}-${item.label}`}>
                            <button
                          type="button"
                          onClick={() => handleSelect(item)}
                          aria-current={active && !editing ? 'page' : undefined}
                          aria-pressed={editing ? isPinned : undefined}
                          className={`flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors ${
                          editing ?
                          isPinned ?
                          'bg-brand-50/70' :
                          'hover:bg-slate-50' :
                          active ?
                          'bg-brand-50' :
                          'hover:bg-slate-50'}`
                          }>
                          
                              <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 ${
                            active && !editing ?
                            'bg-brand-100 text-brand ring-brand-200' :
                            'bg-white text-brand-500 ring-slate-200'}`
                            }>
                            
                                <ModuleIcon name={item.icon} className="h-5 w-5" strokeWidth={1.4} />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-1.5">
                                  <span
                                className={`truncate text-sm font-medium ${
                                active && !editing ? 'text-brand' : 'text-ink'}`
                                }>
                                
                                    {item.label}
                                  </span>
                                  {isPinned && !editing &&
                              <PinIcon
                                className="h-3 w-3 shrink-0 text-brand"
                                strokeWidth={1.8}
                                aria-label="Pinned to top navigation" />

                              }
                                </span>
                                <span className="block truncate text-xs font-normal text-ink-muted">
                                  {item.description}
                                </span>
                              </span>
                              {editing &&
                          <span
                            className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${
                            isPinned ?
                            'bg-brand text-white' :
                            'bg-slate-100 text-ink-muted'}`
                            }>
                            
                                  {isPinned ?
                            <>
                                      <PinOffIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                                      Unpin
                                    </> :

                            <>
                                      <PinIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                                      Pin
                                    </>
                            }
                                </span>
                          }
                            </button>
                          </li>);

                  })}
                    </ul>
                  </section>
              )}
              </div>

              <aside
              aria-label="Quick menu"
              className="hidden min-h-0 flex-col rounded-xl ring-1 ring-slate-200 lg:flex">
              
                <h3 className="shrink-0 px-4 pb-2 pt-4 text-base font-semibold tracking-tight text-ink">Quick menu</h3>
                <ul className="scroll-hairline min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto px-3 pb-4">
                  {quickMenuItems.map((item) => {
                  const active = item.view === activeView;
                  return (
                    <li key={item.label}>
                        <button
                        type="button"
                        onClick={() => handleSelect(item)}
                        aria-current={active ? 'page' : undefined}
                        className="flex w-full items-center gap-3 rounded-lg px-1 py-2.5 text-left transition-colors hover:bg-slate-50">
                        
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-500 ring-1 ring-slate-200">
                            <ModuleIcon name={item.icon} className="h-4 w-4" strokeWidth={1.4} />
                          </span>
                          <span className={`truncate text-sm font-medium ${active ? 'text-brand' : 'text-ink'}`}>
                            {item.label}
                          </span>
                        </button>
                      </li>);

                })}
                </ul>
              </aside>
            </div>

            <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-white shadow-lg transition-colors hover:bg-ink/90">
            
              <XIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}
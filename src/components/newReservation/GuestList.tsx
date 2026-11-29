import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, ChevronDownIcon, PencilIcon, XIcon } from 'lucide-react';
import { iconButton } from './formPrimitives';
import type { GuestEntry } from '../../types/newReservation';
import { pluralize } from '../../utils/booking';

type GuestListProps = {
  guests: GuestEntry[];
  onRename: (guestId: string, name: string) => void;
  onRemove: (guestId: string) => void;
};

export function GuestList({ guests, onRename, onRemove }: GuestListProps) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const adults = guests.filter((guest) => guest.type === 'adult');
  const childCount = guests.length - adults.length;
  const summary = [pluralize(adults.length, 'adult'), childCount ? pluralize(childCount, 'child').replace('childs', 'children') : null].
  filter(Boolean).
  join(', ');
  const named = guests.filter((guest) => guest.name.trim()).length;

  const labelFor = (guest: GuestEntry) => {
    const sameType = guests.filter((item) => item.type === guest.type);
    return `${guest.type === 'adult' ? 'Adult' : 'Child'} ${sameType.indexOf(guest) + 1}`;
  };

  const startEdit = (guest: GuestEntry) => {
    setOpen(true);
    setEditingId(guest.id);
    setDraft(guest.name);
  };

  const commit = () => {
    if (editingId) onRename(editingId, draft.trim());
    setEditingId(null);
  };

  return (
    <div className="rounded-lg border border-slate-200">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200">
        
        <span className="text-[12px] font-medium text-ink">
          Guests <span className="font-normal text-ink-muted">· {summary}</span>
        </span>
        <span className="flex items-center gap-2 text-[11px] text-ink-muted">
          {named}/{guests.length} named
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform duration-200 ease-out ${open ? 'rotate-180' : ''}`}
            aria-hidden="true" />
          
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open &&
        <motion.ul
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden border-t border-slate-100">
          
            {guests.map((guest) => {
            const label = labelFor(guest);
            const removable = guest.type === 'child' || adults.length > 1;
            const editing = editingId === guest.id;
            return (
              <li key={guest.id} className="flex items-center gap-2 px-3 py-1.5">
                  <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-ink-muted">
                  
                    {guest.name ? guest.name.charAt(0).toUpperCase() : guest.type === 'adult' ? 'A' : 'C'}
                  </span>
                  {editing ?
                <input
                  autoFocus
                  aria-label={`${label} name`}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onBlur={commit}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') commit();
                    if (event.key === 'Escape') {
                      event.stopPropagation();
                      setEditingId(null);
                    }
                  }}
                  placeholder="Guest full name"
                  className="h-7 min-w-0 flex-1 rounded-md border border-brand bg-white px-2 text-[12px] text-ink focus:outline-none focus:ring-2 focus:ring-brand-100" /> :


                <span className="min-w-0 flex-1 truncate text-[12px]">
                      {guest.name ?
                  <>
                          <span className="font-medium text-ink">{guest.name}</span>
                          <span className="ml-1.5 text-ink-faint">{label}</span>
                        </> :

                  <span className="text-ink-muted">{label}</span>
                  }
                    </span>
                }
                  {editing ?
                <button type="button" aria-label="Save guest name" onMouseDown={(e) => e.preventDefault()} onClick={commit} className={iconButton}>
                      <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </button> :

                <button type="button" aria-label={`Edit ${label}`} onClick={() => startEdit(guest)} className={iconButton}>
                      <PencilIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                }
                  <button
                  type="button"
                  aria-label={`Remove ${label}`}
                  disabled={!removable}
                  onClick={() => onRemove(guest.id)}
                  className={`${iconButton} hover:text-rose-600`}>
                  
                    <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>);

          })}
          </motion.ul>
        }
      </AnimatePresence>
    </div>);

}
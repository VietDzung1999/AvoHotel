import React from 'react';
import { StickyNoteIcon } from 'lucide-react';

type GuestNotesCalloutProps = {notes: string;editing: boolean;};

/** Preferences & Notes, pulled up under the header so service notes (allergies, room preferences) aren't missed. */
export function GuestNotesCallout({ notes, editing }: GuestNotesCalloutProps) {
  return (
    <section aria-label="Preferences & Notes" className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
      <h3 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-800">
        <StickyNoteIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Preferences & Notes
      </h3>
      {editing ?
      <>
          <label htmlFor="gp-notes" className="sr-only">
            Notes
          </label>
          <textarea
          id="gp-notes"
          name="gp-notes"
          defaultValue={notes}
          rows={2}
          placeholder="Allergies, room preferences, special occasions…"
          className="mt-1.5 w-full resize-none rounded-md border border-amber-200 bg-white px-2 py-1.5 text-[12.5px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" />
        
        </> :
      notes ?
      <p className="mt-1 whitespace-pre-line text-[12.5px] font-medium text-ink">{notes}</p> :

      <p className="mt-1 text-[12px] italic text-amber-800/70">No preferences recorded — click Edit to add one.</p>
      }
    </section>);

}
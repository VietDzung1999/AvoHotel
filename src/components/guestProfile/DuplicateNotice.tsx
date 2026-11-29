import React from 'react';
import { CopyIcon, GitMergeIcon } from 'lucide-react';
import { guestDisplayName, isEmptyValue, type GuestRecord } from '../../data/guestProfiles';

type DuplicateNoticeProps = {guest: GuestRecord;matches: GuestRecord[];onOpen: (guest: GuestRecord) => void;onMerge: (other: GuestRecord) => void;};

/** Explains why two profiles look like the same person and offers to merge them into this one. */
function sharedField(a: GuestRecord, b: GuestRecord) {
  const norm = (value: string) => value.replace(/\s+/g, '').toLowerCase();
  if (!isEmptyValue(a.phone) && norm(a.phone) === norm(b.phone)) return 'phone';
  if (!isEmptyValue(a.email) && norm(a.email) === norm(b.email)) return 'email';
  return 'passport';
}

export function DuplicateNotice({ guest, matches, onOpen, onMerge }: DuplicateNoticeProps) {
  return (
    <section aria-label="Possible duplicate profiles" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2">
      <h3 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-rose-700">
        <CopyIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Possible duplicate
      </h3>
      <ul className="mt-1 divide-y divide-rose-100">
        {matches.map((other) =>
        <li key={other.id} className="flex flex-wrap items-center gap-x-2 gap-y-1 py-1.5">
            <p className="min-w-0 flex-1 text-[12px] text-ink">
              <button type="button" onClick={() => onOpen(other)} className="font-semibold text-rose-700 underline-offset-2 hover:underline">
                {guestDisplayName(other)} #{other.id}
              </button>{' '}
              <span className="text-ink-muted">
                has the same {sharedField(guest, other)} · {other.totalStays} {other.totalStays === 1 ? 'stay' : 'stays'}
              </span>
            </p>
            <button
            type="button"
            onClick={() => onMerge(other)}
            className="flex h-7 items-center gap-1 rounded-md border border-rose-200 bg-white px-2 text-[11.5px] font-semibold text-rose-700 transition-colors hover:bg-rose-100">
            
              <GitMergeIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Merge into this profile
            </button>
          </li>
        )}
      </ul>
    </section>);

}
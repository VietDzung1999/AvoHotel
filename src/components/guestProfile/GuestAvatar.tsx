import React from 'react';
import { UserIcon } from 'lucide-react';
import { guestInitials, type GuestRecord } from '../../data/guestProfiles';

type GuestAvatarProps = {guest: GuestRecord;size?: 'sm' | 'md' | 'lg';};

const sizes = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-[13px]',
  lg: 'h-14 w-14 text-[18px]'
};

/** Initials avatar; gender tint follows the system (pink female, brand male, grey unknown). */
export function GuestAvatar({ guest, size = 'md' }: GuestAvatarProps) {
  const initials = guestInitials(guest);
  const tone =
  guest.gender === 'Female' ?
  'bg-pink-50 text-pink-600 ring-pink-100' :
  guest.gender === 'Male' ?
  'bg-brand-50 text-brand-700 ring-brand-100' :
  'bg-slate-100 text-slate-500 ring-slate-200';

  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full font-bold ring-1 ${sizes[size]} ${tone}`} aria-hidden="true">
      {initials === '?' ? <UserIcon className="h-1/2 w-1/2" strokeWidth={2} /> : initials}
    </span>);

}
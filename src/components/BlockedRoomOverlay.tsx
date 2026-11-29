import React from 'react';
import { BanIcon, CircleXIcon, WrenchIcon } from 'lucide-react';

export type BlockedStatus = 'Out of Order' | 'Out of Inventory' | 'Out of Service';

const tones: Record<BlockedStatus, {Icon: typeof BanIcon;icon: string;veil: string;}> = {
  'Out of Order': { Icon: BanIcon, icon: 'text-rose-300', veil: 'bg-slate-700/70' },
  'Out of Inventory': { Icon: CircleXIcon, icon: 'text-slate-200', veil: 'bg-slate-600/65' },
  'Out of Service': { Icon: WrenchIcon, icon: 'text-orange-300', veil: 'bg-slate-600/65' }
};

export function isBlockedStatus(value: string): value is BlockedStatus {
  return value === 'Out of Order' || value === 'Out of Inventory' || value === 'Out of Service';
}

type BlockedRoomOverlayProps = {
  status: BlockedStatus;
  rounded?: string;
};

/**
 * Solid grey veil over an unsellable room. The status is plain white text
 * (icon + label, same pairing as the summary rail), sitting just below centre
 * so the room number above stays readable through the veil.
 */
export function BlockedRoomOverlay({ status, rounded = 'rounded-lg' }: BlockedRoomOverlayProps) {
  const tone = tones[status];
  return (
    <span
      className={`pointer-events-none absolute inset-0 flex items-center justify-center px-2 pt-7 text-center ${rounded} ${tone.veil}`}>
      
      <span className="inline-flex max-w-full items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-white [text-shadow:0_1px_2px_rgb(15_23_42/0.6)]">
        <tone.Icon className={`h-4 w-4 shrink-0 ${tone.icon}`} strokeWidth={2.4} aria-hidden="true" />
        <span className="truncate">{status}</span>
      </span>
    </span>);

}
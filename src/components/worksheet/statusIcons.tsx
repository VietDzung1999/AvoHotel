import React from 'react';
import {
  BanIcon,
  CircleXIcon,
  DoorOpenIcon,
  LogInIcon,
  LogOutIcon,
  PersonStandingIcon,
  UserSquareIcon,
  WrenchIcon,
  BoxIcon } from
'lucide-react';
import { occupancyStyles, RoomOccupancy } from '../../data/worksheet';

const icons: Record<RoomOccupancy, BoxIcon> = {
  'In House': UserSquareIcon,
  Occupied: PersonStandingIcon,
  'Expected Arrival': LogInIcon,
  'Expected Departure': LogOutIcon,
  Vacant: DoorOpenIcon,
  'Out of Order': BanIcon,
  'Out of Inventory': CircleXIcon,
  'Out of Service': WrenchIcon
};

const housekeepingIcon = "/housekeeping.png";

/** Front Office status shown the way the live PMS shows it: coloured icon + text. */
export function OccupancyStatus({
  occupancy,
  size = 'sm',
  showLabel = true




}: {occupancy: RoomOccupancy;size?: 'sm' | 'md';showLabel?: boolean;}) {
  const Icon = icons[occupancy];
  const tone = occupancyStyles[occupancy].text;
  const iconSize = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  const textSize = size === 'md' ? 'text-[12.5px]' : 'text-[11.5px]';
  return (
    <span className={`inline-flex min-w-0 items-center gap-1 ${tone}`}>
      <Icon
        className={`${iconSize} shrink-0`}
        strokeWidth={2}
        aria-hidden={showLabel}
        aria-label={showLabel ? undefined : occupancy} />
      
      {showLabel && <span className={`truncate font-semibold ${textSize}`}>{occupancy}</span>}
    </span>);

}

/**
 * The marker used everywhere for "a housekeeper is servicing this room".
 * The source artwork is a solid black PNG, so it is masked and tinted to stay
 * on-palette instead of reading as a stray black blob.
 */
export function CleaningIcon({ className = 'h-4 w-4' }: {className?: string;}) {
  return (
    <span
      role="img"
      aria-label="Being serviced"
      className={`${className} shrink-0 bg-slate-400`}
      style={{
        WebkitMaskImage: `url(${housekeepingIcon})`,
        maskImage: `url(${housekeepingIcon})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain'
      }} />);


}

export const occupancyIcons = icons;
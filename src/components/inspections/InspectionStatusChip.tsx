import React from 'react';
import {
  UsersIcon,
  AlertTriangleIcon,
  ClockIcon,
  LoaderIcon,
  BellDotIcon,
  BadgeCheckIcon,
  BanIcon } from
'lucide-react';
import {
  findingsOf,
  inspectionStatusStyles,
  statusLabel,
  statusShort,
  type InspectionRequest,
  type InspectionStatus } from
'../../data/inspections';

type InspectionStatusChipProps = {
  request: InspectionRequest;
  variant?: 'fo' | 'hk';
  compact?: boolean;
  /** Always show the full wording, even on narrow viewports. */
  full?: boolean;
};

export const statusIcon: Record<
  InspectionStatus,
  React.ComponentType<{className?: string;strokeWidth?: number;'aria-hidden'?: boolean;}>> =
{
  Requested: ClockIcon,
  'In Processing': LoaderIcon,
  Completed: BellDotIcon,
  Confirmed: BadgeCheckIcon,
  Cancelled: BanIcon
};

/** Icon + abbreviation at small widths, full wording once there is room. */
export function InspectionStatusChip({
  request,
  variant = 'fo',
  compact = false,
  full = false
}: InspectionStatusChipProps) {
  const findings = request.status === 'Completed' || request.status === 'Confirmed' ? findingsOf(request) : 0;
  const warn = findings > 0 && request.status === 'Completed';
  const styles = inspectionStatusStyles[request.status];
  const Icon = statusIcon[request.status];
  const label = statusLabel(request, variant);
  const short = statusShort(request);
  const findingsLabel = `⚠ ${findings} Finding${findings > 1 ? 's' : ''}`;

  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-1">
      <span
        title={label}
        className={`inline-flex max-w-full items-center gap-1 rounded-full px-1.5 py-0.5 font-medium ${styles.chip} ${
        compact ? 'text-[10px]' : 'text-[11px]'}`
        }>
        
        <Icon className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
        {full ?
        <span className="truncate">{label}</span> :

        <>
            <span className="truncate xl:hidden">{short}</span>
            <span className="hidden truncate xl:inline">{label}</span>
          </>
        }
      </span>
      {findings > 0 &&
      <span
        title={findingsLabel}
        className={`inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-50 px-1.5 py-0.5 font-medium text-rose-500 ${
        compact ? 'text-[10px]' : 'text-[11px]'}`
        }>
        
          <AlertTriangleIcon className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
          {full ? findingsLabel.replace('⚠ ', '') : <span className="tabular-nums">{findings}</span>}
          {!full && <span className="hidden xl:inline">Findings</span>}
        </span>
      }
    </span>);

}

export function GroupBadge({ rooms }: {rooms: string[];}) {
  if (rooms.length < 2) return null;
  return (
    <span
      title={`Group booking · rooms ${rooms.join(', ')}`}
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-brand-50 px-1 py-0.5 text-[10px] font-semibold text-brand">
      
      <UsersIcon className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
      {rooms.length}
    </span>);

}

/** Room cell shared by both queue tables: group rooms read as part of one booking. */
export function RoomCell({
  room,
  request,
  isGroup,
  highlight





}: {room: string;request: InspectionRequest;isGroup: boolean;highlight?: 'new' | 'result' | null;}) {
  return (
    <span className="flex items-center gap-2">
      {highlight &&
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${highlight === 'result' ? 'bg-emerald-500' : 'bg-amber-500'}`}
        aria-label={highlight === 'result' ? 'New result' : 'New request'} />

      }
      {isGroup ?
      <span
        title={`Group booking · rooms ${request.rooms.join(', ')}`}
        className="flex min-w-0 items-center gap-1.5 border-l-2 border-brand pl-2">
        
          <UsersIcon className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={1.9} aria-hidden="true" />
          <span className="font-semibold tabular-nums text-ink">{room}</span>
        </span> :

      <span className="pl-[calc(0.5rem+2px)] font-semibold tabular-nums text-ink">{room}</span>
      }
    </span>);

}
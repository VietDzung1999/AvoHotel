import React from 'react';
import { ClipboardCheckIcon, XCircleIcon, LoaderIcon, CheckCircle2Icon, AlertTriangleIcon } from 'lucide-react';
import { findingsOf, inspectionStatusStyles, statusLabel, type InspectionRequest } from '../../data/inspections';

type RequestCheckoutControlProps = {
  request: InspectionRequest | undefined;
  label?: string;
  size?: 'sm' | 'md';
  onRequest: () => void;
  onCancel: (id: string) => void;
};

/** Front-office control that mirrors the housekeeping inspection status for a room or group. */
export function RequestCheckoutControl({
  request,
  label = 'Request Checkout',
  size = 'md',
  onRequest,
  onCancel
}: RequestCheckoutControlProps) {
  const sm = size === 'sm';
  const buttonClass = sm ? 'h-7 px-2.5 text-[11px]' : 'h-9 px-3 text-[13px]';
  const iconClass = sm ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const status = request?.status;

  if (!request || status === 'Cancelled' || status === 'Confirmed') {
    return (
      <button
        type="button"
        onClick={onRequest}
        title={label}
        aria-label={label}
        className={`flex items-center justify-center gap-1.5 rounded-lg bg-brand font-medium text-white transition-colors hover:bg-brand-600 ${buttonClass} ${
        sm ? 'w-7 sm:w-auto sm:px-2.5' : 'w-9 px-0 lg:w-auto lg:px-3'}`
        }>
        
        <ClipboardCheckIcon className={`${iconClass} shrink-0`} strokeWidth={1.7} aria-hidden="true" />
        <span className={sm ? 'hidden sm:inline' : 'hidden lg:inline'}>{label}</span>
      </button>);

  }

  if (status === 'Requested') {
    return (
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-600">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
          Requested
        </span>
        <button
          type="button"
          onClick={() => onCancel(request.id)}
          title="Cancel request"
          className={`flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white font-medium text-rose-500 transition-colors hover:border-rose-300 hover:bg-rose-50 ${
          sm ? 'h-7 px-2 text-[11px]' : 'h-8 px-2.5 text-[12px]'}`
          }>
          
          <XCircleIcon className={`${iconClass} shrink-0`} strokeWidth={1.7} aria-hidden="true" />
          Cancel Request
        </button>
      </div>);

  }

  const findings = findingsOf(request);
  const StatusIcon = status === 'In Processing' ? LoaderIcon : findings ? AlertTriangleIcon : CheckCircle2Icon;
  const helper =
  status === 'In Processing' ?
  `Housekeeping inspecting${request.hkStaff ? ` · ${request.hkStaff}` : ''} — cannot cancel` :
  findings ?
  `${findings} finding(s) to review` :
  'Inspection completed · ready for checkout';

  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        findings ? 'bg-rose-50 text-rose-500' : inspectionStatusStyles[status].chip}`
        }>
        
        <StatusIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        {statusLabel(request)}
        {findings > 0 && ` · ${findings} Finding${findings > 1 ? 's' : ''}`}
      </span>
      <span className="hidden text-[11px] text-ink-muted xl:inline">{helper}</span>
    </div>);

}
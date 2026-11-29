import React from 'react';
import { BanIcon, BarChart3Icon, CalendarIcon, CircleAlertIcon, ClockIcon, HistoryIcon, HomeIcon, TrendingUpIcon, WalletIcon } from 'lucide-react';
import type { GuestRecord } from '../../data/guestProfiles';
import { Field, FieldGrid, ProfileSection } from './ProfileFields';

type StatisticTabProps = {guest: GuestRecord;editing: boolean;wide: boolean;};

function Metric({ icon: Icon, label, value, tone }: {icon: typeof ClockIcon;label: string;value: string | number;tone: string;}) {
  return (
    <div className="flex items-center gap-2.5 py-1">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tone}`}>
        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint">{label}</p>
        <p className="text-[17px] font-bold leading-tight tabular-nums text-ink">{value}</p>
      </div>
    </div>);

}

/** Statistic tab — previous stay, a summary where revenue leads, then the commercial codes. */
export function StatisticTab({ guest, editing, wide }: StatisticTabProps) {
  return (
    <div className={`grid gap-2.5 ${wide ? 'lg:grid-cols-2' : ''}`}>
      <div className="space-y-2.5">
        <ProfileSection title="Previous Stay Information" icon={HistoryIcon}>
          <FieldGrid cols={3}>
            <Field label="First Visit" value={guest.firstVisit} editing={false} icon={CalendarIcon} tone="font-medium text-brand-700" />
            <Field label="Last Visit" value={guest.lastVisit} editing={false} icon={CalendarIcon} tone="font-medium text-brand-700" />
            <Field label="Last Room" value={guest.lastRoom} editing={false} icon={HomeIcon} tone="font-semibold text-ink" />
          </FieldGrid>
        </ProfileSection>

        <ProfileSection title="Statics Summary" icon={BarChart3Icon}>
          <div className="mb-2 flex items-center gap-3 rounded-lg bg-brand-50 px-3 py-2.5 ring-1 ring-brand-100">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
              <WalletIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-wide text-brand-700">Total Revenue</p>
              <p className="text-[20px] font-bold leading-tight tabular-nums text-brand-700">
                {guest.totalRevenue} <span className="text-[11px] font-semibold">VND</span>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-4">
            <Metric icon={ClockIcon} label="Total Nights" value={guest.totalNights} tone="bg-brand-50 text-brand" />
            <Metric icon={TrendingUpIcon} label="Total Stays" value={guest.totalStays} tone="bg-emerald-50 text-emerald-700" />
            <Metric icon={BanIcon} label="# Cancellations" value={guest.cancellations} tone="bg-amber-50 text-amber-600" />
            <Metric icon={CircleAlertIcon} label="# No Shows" value={guest.noShows} tone="bg-rose-50 text-rose-600" />
          </div>
        </ProfileSection>
      </div>

      <ProfileSection title="Statistic" icon={BarChart3Icon}>
        <FieldGrid>
          <Field label="Rate" value={guest.rate} editing={editing} hint />
          <Field label="TA/CD #2" value={guest.tacd2} editing={editing} hint />
          <Field label="Market Segment" value={guest.marketSegment} editing={editing} hint tone="font-medium text-brand-700" />
          <Field label="Market Business" value={guest.marketBusiness} editing={editing} hint />
          <Field label="Sub Segment" value={guest.subSegment} editing={editing} hint span={2} />
          <Field label="Booking Source" value={guest.bookingSource} editing={editing} hint tone="font-medium text-emerald-700" />
          <Field label="FOC Complimentary" value={guest.focComplimentary} editing={editing} hint />
        </FieldGrid>
      </ProfileSection>
    </div>);

}
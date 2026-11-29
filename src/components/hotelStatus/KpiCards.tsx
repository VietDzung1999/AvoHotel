import React from "react";
import { ArrowDownRightIcon, ArrowUpRightIcon, CoinsIcon, DoorOpenIcon, PercentIcon, SparklesIcon, BoxIcon } from "lucide-react";
import { forecastRows, housekeepingRows, occupancySnapshot } from "../../data/hotelStatus";
import { hkStateStyles } from "../../data/worksheet";
type Trend = {
  value: string;
  up: boolean;
  good: boolean;
};
type KpiCardProps = {
  icon: BoxIcon;
  tone: string;
  label: string;
  badge: {
    text: string;
    tone: string;
  };
  value: string;
  caption: string;
  trend: Trend;
  footer?: React.ReactNode;
};
function KpiCard({
  icon: Icon,
  tone,
  label,
  badge,
  value,
  caption,
  trend,
  footer
}: KpiCardProps) {
  const TrendIcon = trend.up ? ArrowUpRightIcon : ArrowDownRightIcon;
  return <article className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white px-3 py-2.5">
      <header className="flex items-center gap-2">
        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${tone}`}>
          <Icon className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <h2 className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink-muted">{label}</h2>
        <span className={`shrink-0 rounded-full px-2 py-px text-[10.5px] font-semibold ${badge.tone}`}>{badge.text}</span>
      </header>
      <p className="mt-2 flex min-w-0 items-baseline gap-1.5">
        <span className="truncate text-[22px] font-bold leading-none tabular-nums text-ink">{value}</span>
        <span className="truncate text-[11.5px] text-ink-muted">{caption}</span>
      </p>
      {footer}
      <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ink-muted">
        <span className={`inline-flex items-center gap-0.5 font-semibold ${trend.good ? 'text-emerald-700' : 'text-rose-600'}`}>
          <TrendIcon className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
          {trend.value}
        </span>
        vs yesterday
      </p>
    </article>;
}

/** Four compact headline cards (v24 layout): icon · name · status label, big figure + caption, change vs yesterday. */
export function KpiCards() {
  const {
    hotelRooms,
    totalOcc,
    availableTonight,
    pct
  } = occupancySnapshot;
  const hk = Object.fromEntries(housekeepingRows.map((row) => [row.label, row.occupied + (row.vacant ?? 0)]));
  const segments = [{
    key: 'Inspected',
    value: hk['Inspected Rooms'],
    dot: hkStateStyles.Inspected.dot
  }, {
    key: 'Clean',
    value: hk['Clear Rooms'],
    dot: hkStateStyles.Clean.dot
  }, {
    key: 'Dirty',
    value: hk['Dirty Rooms'],
    dot: hkStateStyles.Dirty.dot
  }];
  const hkTotal = segments.reduce((sum, seg) => sum + seg.value, 0);
  return <section aria-label="Key figures" className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard icon={PercentIcon} tone="bg-brand-50 text-brand" label="Occupancy" badge={{
      text: 'High',
      tone: 'bg-emerald-50 text-emerald-700'
    }} value={pct} caption={`${totalOcc} / ${hotelRooms} rooms`} trend={{
      value: '+2.3 pts',
      up: true,
      good: true
    }} footer={<span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-brand-50" aria-hidden="true">
            <span className="block h-full rounded-full bg-brand" style={{
        width: pct
      }} />
          </span>} />
      <KpiCard icon={DoorOpenIcon} tone="bg-slate-100 text-slate-600" label="Available Tonight" badge={{
      text: 'Limited',
      tone: 'bg-amber-50 text-amber-700'
    }} value={String(availableTonight)} caption="rooms left to sell" trend={{
      value: '-4 rooms',
      up: false,
      good: true
    }} />
      <KpiCard icon={CoinsIcon} tone="bg-amber-50 text-amber-600" label="Room Revenue (Forecast)" badge={{
      text: 'On track',
      tone: 'bg-brand-50 text-brand-700'
    }} value={forecastRows[0].value} caption="VND" trend={{
      value: '+6.8%',
      up: true,
      good: true
    }} />
      <KpiCard icon={SparklesIcon} tone="bg-emerald-50 text-emerald-700" label="Housekeeping" badge={{
      text: 'Attention',
      tone: 'bg-rose-50 text-rose-600'
    }} value={String(hk['Dirty Rooms'])} caption="dirty rooms" trend={{
      value: '-12 rooms',
      up: false,
      good: true
    }} footer={<div className="mt-2 flex items-center gap-2">
            <span className="flex h-1.5 flex-1 gap-px overflow-hidden rounded-full" aria-hidden="true">
              {segments.map((seg) => <span key={seg.key} className={seg.dot} style={{
          width: `${seg.value / hkTotal * 100}%`
        }} />)}
            </span>
            <span className="flex shrink-0 items-center gap-2 text-[10.5px] text-ink-muted">
              {segments.map((seg) => <span key={seg.key} className="inline-flex items-center gap-1" title={seg.key}>
                  <span className={`h-1.5 w-1.5 rounded-full ${seg.dot}`} aria-hidden="true" />
                  <span className="font-semibold tabular-nums text-ink">{seg.value}</span>
                </span>)}
            </span>
          </div>} />
    </section>;
}
import React from "react";
import { BedDoubleIcon, DoorOpenIcon, GiftIcon, HomeIcon, MoonStarIcon, PercentIcon, SigmaIcon, UserIcon, UsersIcon, BoxIcon } from "lucide-react";
import { endOfDay, ProjectionKey } from "../../data/hotelStatus";
import { Panel, RowIcon } from "./Panel";
const icons: Record<ProjectionKey, BoxIcon> = {
  individuals: UserIcon,
  groups: UsersIcon,
  occNoCompHu: PercentIcon,
  comp: GiftIcon,
  occNoHu: BedDoubleIcon,
  houseUse: HomeIcon,
  totalOcc: SigmaIcon,
  available: DoorOpenIcon
};
const cols = 'grid grid-cols-[minmax(0,1fr)_3rem_3rem_3.5rem] items-center gap-x-2';

/** End Of Day Projection · Rooms · Pax · Occupancy — a ledger that closes on the two totals. */
export function EndOfDayProjection() {
  const body = endOfDay.filter((row) => row.key !== 'totalOcc' && row.key !== 'available');
  const total = endOfDay.find((row) => row.key === 'totalOcc');
  const available = endOfDay.find((row) => row.key === 'available');
  return <Panel title="End Of Day Projection" subtitle="Rooms · Pax · Occupancy" icon={MoonStarIcon}>
      <div className="flex h-full flex-col">
        <div className={`${cols} border-b border-slate-100 pb-1.5 text-right text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint`}>
          <span className="text-left">Projection</span>
          <span>Rooms</span>
          <span>Pax</span>
          <span>Occ</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {body.map((row) => <li key={row.key} className={`${cols} py-1`}>
              <span className="flex min-w-0 items-center gap-2">
                <RowIcon icon={icons[row.key]} tone="bg-slate-50 text-ink-muted" />
                <span className="truncate text-[12.5px] text-ink" title={row.label}>
                  {row.label}
                </span>
              </span>
              <span className="text-right text-[12.5px] font-semibold tabular-nums text-ink">{row.rooms}</span>
              <span className="text-right text-[12.5px] tabular-nums text-ink-muted">{row.pax ?? ''}</span>
              <span className="text-right text-[12px] tabular-nums text-ink-muted">{row.occupancy ?? ''}</span>
            </li>)}
        </ul>

        <div className="mt-auto space-y-1.5 pt-2">
          {total && <div className={`${cols} rounded-lg bg-brand-50 px-2 py-2`}>
              <span className="flex min-w-0 items-center gap-2">
                <RowIcon icon={icons.totalOcc} tone="bg-white text-brand" />
                <span className="truncate text-[12.5px] font-semibold text-brand-700">{total.label}</span>
              </span>
              <span className="text-right text-[14px] font-bold tabular-nums text-brand-700">{total.rooms}</span>
              <span className="text-right text-[12.5px] tabular-nums text-brand-700">{total.pax}</span>
              <span className="text-right text-[12.5px] font-bold tabular-nums text-brand-700">{total.occupancy}</span>
            </div>}
          {available && <div className={`${cols} rounded-lg bg-emerald-50 px-2 py-2`}>
              <span className="flex min-w-0 items-center gap-2">
                <RowIcon icon={icons.available} tone="bg-white text-emerald-700" />
                <span className="truncate text-[12.5px] font-semibold text-emerald-800">{available.label}</span>
              </span>
              <span className="text-right text-[14px] font-bold tabular-nums text-emerald-800">{available.rooms}</span>
              <span />
              <span />
            </div>}
        </div>
      </div>
    </Panel>;
}
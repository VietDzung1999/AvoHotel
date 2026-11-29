import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { BanIcon, BuildingIcon, CircleXIcon, DoorOpenIcon, HotelIcon, TagIcon, BoxIcon } from "lucide-react";
import { roomBreakdown, roomSummary, SummaryKey } from "../../data/hotelStatus";
import { statusStyles } from "../../data/roomMap";
import { Panel, RowIcon } from "./Panel";

const summaryIcons: Record<SummaryKey, {icon: BoxIcon;tone: string;}> = {
  hotel: { icon: BuildingIcon, tone: 'bg-white text-brand ring-1 ring-brand-200' },
  ooiPhu: { icon: CircleXIcon, tone: `bg-slate-100 ${statusStyles['Out of Inventory'].text}` },
  available: { icon: DoorOpenIcon, tone: `bg-slate-100 ${statusStyles.Vacant.text}` },
  ooo: { icon: BanIcon, tone: `bg-rose-50 ${statusStyles['Out of Order'].text}` },
  saleable: { icon: TagIcon, tone: 'bg-emerald-50 text-emerald-700' }
};

/* Slice colours follow the system statuses: Occupied (OCC cyan), Available (Vacant grey), Out of Order red. */
const sliceColor: Record<string, {fill: string;dot: string;}> = {
  'Occupied Rooms': { fill: '#06b6d4', dot: 'bg-cyan-500' },
  'Available Tonight': { fill: '#94a3b8', dot: 'bg-slate-400' },
  'Out Of Order': { fill: '#f43f5e', dot: 'bg-rose-500' }
};

function SubTitle({ children }: {children: React.ReactNode;}) {
  return <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-muted">{children}</h3>;
}

/** Room & Occupancy Overview — Room Summary | Room Breakdown (donut) on one row. */
export function RoomOccupancyOverview() {
  const saleable = roomBreakdown.find((row) => row.label === 'Saleable Rooms');
  const slices = roomBreakdown.filter((row) => row.label !== 'Saleable Rooms');
  const pieData = slices.filter((row) => row.value > 0);

  return <Panel title="Room & Occupancy Overview" subtitle="Room inventory and occupancy breakdown" icon={HotelIcon}>
      <div className="grid gap-3 md:grid-cols-2 md:gap-0 md:divide-x md:divide-slate-100">
        <div className="min-w-0 md:pr-4">
          <SubTitle>Room Summary</SubTitle>
          <ul className="space-y-0.5">
            {roomSummary.map((row) => {
            const { icon, tone } = summaryIcons[row.key];
            const isHotel = row.key === 'hotel';
            return <li key={row.key} className={isHotel ? 'mb-1 flex items-center gap-2 rounded-lg bg-brand-50 px-2 py-1.5 ring-1 ring-brand-200' : 'flex items-center gap-2 border-b border-slate-100 px-2 py-1 last:border-b-0'}>
                  <RowIcon icon={icon} tone={tone} />
                  <span className={`min-w-0 flex-1 truncate ${isHotel ? 'text-[12.5px] font-semibold text-brand-700' : 'text-[12px] text-ink'}`}>{row.label}</span>
                  <span className={`font-bold tabular-nums ${isHotel ? 'text-[16px] text-brand-700' : 'text-[13px] text-ink'}`}>{row.qty}</span>
                </li>;
          })}
          </ul>
        </div>

        <figure className="flex min-w-0 flex-col md:pl-4">
          <SubTitle>Room Breakdown</SubTitle>
          <div className="flex flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <div className="relative h-[132px] w-[132px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="label" innerRadius={44} outerRadius={64} startAngle={90} endAngle={-270} paddingAngle={pieData.length > 1 ? 2 : 0} stroke="none" isAnimationActive={false}>
                    {pieData.map((row) => <Cell key={row.label} fill={sliceColor[row.label].fill} />)}
                  </Pie>
                  <Tooltip formatter={(value: number, name: string) => [`${value} rooms`, name]} contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: '#e2e8f0' }} />
                </PieChart>
              </ResponsiveContainer>
              <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[20px] font-bold leading-none tabular-nums text-ink">{saleable?.value}</span>
                <span className="mt-1 text-[10px] text-ink-muted">Saleable Rooms</span>
              </span>
            </div>
            <figcaption className="min-w-[11rem] flex-1">
              <ul className="divide-y divide-slate-100">
                {slices.map((row) => <li key={row.label} className="flex items-center gap-2 py-1.5 text-[12px]">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${sliceColor[row.label].dot}`} aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate text-ink">{row.label}</span>
                    <span className="w-8 text-right font-bold tabular-nums text-ink">{row.value}</span>
                    <span className="w-12 text-right tabular-nums text-ink-muted">{row.pct}%</span>
                  </li>)}
              </ul>
            </figcaption>
          </div>
        </figure>
      </div>
    </Panel>;
}
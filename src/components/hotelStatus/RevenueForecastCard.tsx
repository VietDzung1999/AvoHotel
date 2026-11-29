import React from "react";
import { Area, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { BarChart3Icon, BedDoubleIcon, CoinsIcon, TrendingUpIcon, BoxIcon } from "lucide-react";
import { forecastRows, forecastSeries, ForecastKey } from "../../data/hotelStatus";
import { Panel, RowIcon } from "./Panel";
const icons: Record<ForecastKey, {
  icon: BoxIcon;
  tone: string;
}> = {
  revenue: {
    icon: CoinsIcon,
    tone: 'bg-brand-50 text-brand'
  },
  adr: {
    icon: BedDoubleIcon,
    tone: 'bg-amber-50 text-amber-600'
  },
  revpar: {
    icon: TrendingUpIcon,
    tone: 'bg-emerald-50 text-emerald-700'
  }
};

/** Forecast — Room Revenue (area) and Occupancy Rate (line) for the next 7 days, then ADR / RevPAR. */
export function RevenueForecastCard() {
  const [lead, ...rest] = forecastRows;
  return <Panel title="Forecast" subtitle="Room Revenue · Occupancy Rate · next 7 days" icon={BarChart3Icon} aside={<span className="flex shrink-0 items-center gap-3 pt-1 text-[11px] text-ink-muted">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-brand" aria-hidden="true" />
            Revenue
          </span>
          <span className="flex items-center gap-1">
            <span className="h-0.5 w-3 rounded bg-amber-500" aria-hidden="true" />
            Occ %
          </span>
        </span>}>
      <div className="flex h-full flex-col">
        <p className="text-[11.5px] text-ink-muted">{lead.label}</p>
        <p className="mt-1 text-[24px] font-bold leading-none tabular-nums text-ink">
          {lead.value} <span className="text-[12px] font-medium text-ink-muted">VND</span>
        </p>

        <div className="mt-3 h-[150px] min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={forecastSeries} margin={{
            top: 4,
            right: 0,
            bottom: 0,
            left: -18
          }}>
              <CartesianGrid stroke="#eef2f6" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{
              fontSize: 10.5,
              fill: '#64748b'
            }} />
              <YAxis yAxisId="rev" tickLine={false} axisLine={false} tick={{
              fontSize: 10.5,
              fill: '#94a3b8'
            }} width={40} />
              <YAxis yAxisId="occ" orientation="right" domain={[60, 100]} hide />
              <Tooltip contentStyle={{
              fontSize: 12,
              borderRadius: 8,
              borderColor: '#e2e8f0'
            }} formatter={(value: number, name: string) => name === 'revenue' ? [`${value}M VND`, 'Room Revenue'] : [`${value}%`, 'Occupancy Rate']} />
              <Area yAxisId="rev" dataKey="revenue" type="monotone" stroke="#1c7dad" strokeWidth={2} fill="#1c7dad" fillOpacity={0.12} isAnimationActive={false} />
              <Line yAxisId="occ" dataKey="occupancy" type="monotone" stroke="#f59e0b" strokeWidth={2} dot={{
              r: 2.5
            }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <ul className="mt-2 divide-y divide-slate-100 border-t border-slate-100">
          {rest.map((row) => <li key={row.key} className="flex items-center gap-2.5 py-2">
              <RowIcon icon={icons[row.key].icon} tone={icons[row.key].tone} />
              <span className="min-w-0 flex-1 text-[12px] leading-snug text-ink-muted">{row.label}</span>
              <span className="text-[14px] font-bold tabular-nums text-ink">{row.value}</span>
            </li>)}
        </ul>
      </div>
    </Panel>;
}
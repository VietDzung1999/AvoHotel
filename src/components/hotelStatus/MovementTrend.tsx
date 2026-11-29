import React, { useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { movementProgress, movementTrend } from '../../data/hotelStatus';

type Unit = 'rooms' | 'pax';

/** Right column of Movement: arrivals / departures line chart (row 1) and actual-vs-expected bars (row 2). */
export function MovementTrend() {
  const [unit, setUnit] = useState<Unit>('rooms');
  const arrKey = unit === 'rooms' ? 'arrRooms' : 'arrPax';
  const depKey = unit === 'rooms' ? 'depRooms' : 'depPax';

  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <div className="flex min-h-[220px] flex-1 flex-col rounded-lg bg-slate-50 px-2.5 pb-1.5 pt-2">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-3 text-[11px] text-ink-muted">
            <span className="flex items-center gap-1">
              <span className="h-[3px] w-3.5 rounded bg-teal-600" aria-hidden="true" />
              Arrivals Actual
            </span>
            <span className="flex items-center gap-1">
              <span className="h-[3px] w-3.5 rounded bg-[#d6407e]" aria-hidden="true" />
              Departure Actual
            </span>
          </span>
          <div role="radiogroup" aria-label="Unit" className="flex rounded-md bg-white p-0.5 text-[11px] font-semibold ring-1 ring-slate-200">
            {(['rooms', 'pax'] as Unit[]).map((value) =>
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={unit === value}
              onClick={() => setUnit(value)}
              className={`rounded px-2 py-0.5 transition-colors duration-150 ease-out ${
              unit === value ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink'}`
              }>
              
                {value === 'rooms' ? 'Rooms' : 'Pax'}
              </button>
            )}
          </div>
        </div>
        <div className="min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={movementTrend} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <CartesianGrid stroke="#cbd5e1" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: '#e2e8f0' }} />
              <Line dataKey={arrKey} name="Arrivals Actual" type="monotone" stroke="#0d9488" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
              <Line dataKey={depKey} name="Departure Actual" type="monotone" stroke="#d6407e" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <ul className="space-y-2.5 rounded-lg bg-slate-50 px-3 py-2.5">
        {movementProgress.map((item) => {
          const pct = Math.round(item.value / item.of * 100);
          return (
            <li key={item.label}>
              <div className="flex items-baseline justify-between gap-2 text-[11.5px]">
                <span className="truncate text-ink">{item.label}</span>
                <span className="shrink-0 tabular-nums">
                  <span className="font-bold text-ink">{item.value}</span>
                  <span className="text-ink-muted"> / {item.of}</span>
                  <span className="ml-1.5 text-ink-faint">{pct}%</span>
                </span>
              </div>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true">
                <span className={`block h-full rounded-full ${item.tone}`} style={{ width: `${pct}%` }} />
              </span>
            </li>);

        })}
      </ul>
    </div>);

}
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import type { MovementRow } from '../data/hotelStatus';
import { DatePicker } from '../components/DatePicker';
import { KpiCards } from '../components/hotelStatus/KpiCards';
import { RoomOccupancyOverview } from '../components/hotelStatus/RoomOccupancyOverview';
import { MovementBoard } from '../components/hotelStatus/MovementBoard';
import { RevenueForecastCard } from '../components/hotelStatus/RevenueForecastCard';
import { HousekeepingStatusPanel } from '../components/hotelStatus/HousekeepingStatusPanel';
import { EndOfDayProjection } from '../components/hotelStatus/EndOfDayProjection';
import { ALL_HOTELS, LocationSelect } from '../components/hotelStatus/LocationSelect';
import { MovementDetailDrawer } from '../components/hotelStatus/MovementDetailDrawer';
import { HkRoomsDrawer } from '../components/hotelStatus/HkRoomsDrawer';
import { LinkHint } from '../components/hotelStatus/Panel';

type Drill = {kind: 'movement' | 'hk';label: string;count: number;} | null;

/**
 * Layout (desktop):
 *  4 KPI cards
 *  Room & Occupancy Overview: Room Summary | Room Breakdown
 *  Movement: data rows (4) | charts (6)
 *  House Keeping | End Of Day Projection | Forecast
 */
export function HotelStatusPage() {
  const [location, setLocation] = useState(ALL_HOTELS);
  const [hotelDate, setHotelDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [drill, setDrill] = useState<Drill>(null);

  return (
    <main className="scroll-thin h-full w-full overflow-y-auto bg-slate-100">
      <div className="space-y-2.5 px-2.5 py-2.5 sm:px-3">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-[18px] font-bold leading-tight text-ink">Hotel Status</h1>
            <p className="text-[12px] text-ink-muted">Monitor real-time room status and housekeeping updates</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 hidden lg:inline-flex">
              <LinkHint />
            </span>
            <LocationSelect value={location} onChange={setLocation} />
            <DatePicker value={hotelDate} onChange={setHotelDate} ariaLabel="Hotel date" className="w-40" />
          </div>
        </header>

        <KpiCards />

        <RoomOccupancyOverview />

        <MovementBoard onOpen={(row: MovementRow) => setDrill({ kind: 'movement', label: row.label, count: row.rooms })} />

        <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          <HousekeepingStatusPanel onOpen={(label, count) => setDrill({ kind: 'hk', label, count })} />
          <EndOfDayProjection />
          <div className="md:col-span-2 xl:col-span-1">
            <RevenueForecastCard />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drill?.kind === 'movement' &&
        <MovementDetailDrawer key={drill.label} label={drill.label} rooms={drill.count} onClose={() => setDrill(null)} />
        }
        {drill?.kind === 'hk' &&
        <HkRoomsDrawer key={drill.label} label={drill.label} count={drill.count} onClose={() => setDrill(null)} />
        }
      </AnimatePresence>
    </main>);

}
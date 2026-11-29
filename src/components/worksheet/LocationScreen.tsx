import React from 'react';
import {
  ArrowRightIcon,
  ShipIcon,
  Building2Icon,
  CakeIcon,
  TriangleAlertIcon,
  DoorOpenIcon } from
'lucide-react';
import { hkStateStyles, roomHasBirthday, worksheetBuildings, type HkState, type WorksheetRoom } from '../../data/worksheet';
import { CleaningIcon } from './statusIcons';
import { HkRatioBar } from './HkRatioBar';

type LocationScreenProps = {
  rooms: WorksheetRoom[];
  onSelect: (building: string, floor: string | null) => void;
};

type Stats = {
  total: number;
  dirty: number;
  touchUp: number;
  clean: number;
  inspected: number;
  arrivals: number;
  departures: number;
  birthdays: number;
  flags: number;
  cleaning: number;
};

const emptyStats: Stats = {
  total: 0,
  dirty: 0,
  touchUp: 0,
  clean: 0,
  inspected: 0,
  arrivals: 0,
  departures: 0,
  birthdays: 0,
  flags: 0,
  cleaning: 0
};

function statsFor(rooms: WorksheetRoom[]): Stats {
  return rooms.reduce<Stats>(
    (acc, room) => ({
      total: acc.total + 1,
      dirty: acc.dirty + (room.hkState === 'Dirty' ? 1 : 0),
      touchUp: acc.touchUp + (room.hkState === 'TouchUp' ? 1 : 0),
      clean: acc.clean + (room.hkState === 'Clean' ? 1 : 0),
      inspected: acc.inspected + (room.hkState === 'Inspected' ? 1 : 0),
      arrivals: acc.arrivals + (room.occupancy === 'Expected Arrival' ? 1 : 0),
      departures: acc.departures + (room.occupancy === 'Expected Departure' ? 1 : 0),
      birthdays: acc.birthdays + (roomHasBirthday(room) ? 1 : 0),
      flags: acc.flags + (room.discrepancy ? 1 : 0),
      cleaning: acc.cleaning + (room.cleaning ? 1 : 0)
    }),
    emptyStats
  );
}

const hkOrder: {key: HkState;label: string;}[] = [
{ key: 'Inspected', label: 'Inspected' },
{ key: 'Clean', label: 'Clean' },
{ key: 'Dirty', label: 'Dirty' },
{ key: 'TouchUp', label: 'TouchUp' }];


const statKey: Record<HkState, keyof Stats> = {
  Inspected: 'inspected',
  Clean: 'clean',
  Dirty: 'dirty',
  TouchUp: 'touchUp'
};

/** Step 1 of the worksheet: choose the building and floor to work on. */
export function LocationScreen({ rooms, onSelect }: LocationScreenProps) {
  const all = statsFor(rooms);

  return (
    <div className="scroll-thin h-full overflow-y-auto px-3 pb-5 pt-3 sm:px-4">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 pb-2.5">
        <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">Worksheet Online</h1>
        <span className="h-5 w-px bg-slate-300" aria-hidden="true" />
        <p className="text-[13px] font-semibold text-ink-muted">Select a location</p>
      </header>

      <section
        aria-label="Property summary"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        
        <SummaryCard
          label="Total rooms"
          value={all.total}
          caption={`${worksheetBuildings.length} locations`}
          icon={<DoorOpenIcon className="h-4 w-4 text-ink-muted" aria-hidden="true" />} />
        
        {hkOrder.map((entry) =>
        <SummaryCard
          key={entry.key}
          label={entry.label}
          value={all[statKey[entry.key]] as number}
          icon={<span className={`h-3 w-3 rounded-full ${hkStateStyles[entry.key].dot}`} aria-hidden="true" />} />

        )}
      </section>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 px-0.5">
        <span className="flex items-center gap-1.5 text-[11.5px] text-ink-muted">
          <CakeIcon className="h-3.5 w-3.5 text-pink-500" aria-hidden="true" />
          Birthday
        </span>
        <span className="flex items-center gap-1.5 text-[11.5px] text-ink-muted">
          <CleaningIcon className="h-3.5 w-3.5" />
          Being serviced
        </span>
        <span className="flex items-center gap-1.5 text-[11.5px] text-ink-muted">
          <TriangleAlertIcon className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
          Room discrepancy
        </span>
      </div>

      {worksheetBuildings.map((building) => {
        const buildingRooms = rooms.filter((room) => room.building === building.name);
        const buildingStats = statsFor(buildingRooms);
        const Icon = building.kind === 'Cruise' ? ShipIcon : Building2Icon;
        return (
          <section key={building.name} aria-label={building.name} className="mt-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h2 className="flex items-center gap-2 text-[14px] font-bold text-ink">
                <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                {building.name}
              </h2>
              <span className="text-[11.5px] tabular-nums text-ink-muted">
                {buildingStats.total} rooms · {building.floors.length} floors
              </span>
            </div>

            <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
              <li>
                <button
                  type="button"
                  onClick={() => onSelect(building.name, null)}
                  className="group flex h-full w-full flex-col gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2.5 text-left transition-colors hover:border-brand hover:bg-brand-100">
                  
                  <span className="flex items-center gap-1.5">
                    <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span className="truncate text-[13.5px] font-bold text-brand-700">{building.name}</span>
                  </span>
                  <StatusBar stats={buildingStats} />
                  <span className="mt-auto flex items-center justify-between text-[11px] text-brand-700">
                    <span className="tabular-nums">{buildingStats.total} rooms · every floor</span>
                    <ArrowRightIcon
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true" />
                    
                  </span>
                </button>
              </li>

              {building.floors.map((floor) => {
                const stats = statsFor(buildingRooms.filter((room) => room.floor === floor));
                return (
                  <li key={floor}>
                    <button
                      type="button"
                      onClick={() => onSelect(building.name, floor)}
                      className="group flex h-full w-full flex-col gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition-colors hover:border-brand-300 hover:bg-brand-50">
                      
                      <span className="flex items-center gap-2">
                        <span className="text-[13.5px] font-bold text-ink">{floor}</span>
                        <span className="ml-auto flex items-center gap-1">
                          {stats.cleaning > 0 && <CleaningIcon className="h-3.5 w-3.5" />}
                          {stats.birthdays > 0 &&
                          <CakeIcon className="h-3.5 w-3.5 text-pink-500" aria-label="Birthday on this floor" />
                          }
                          {stats.flags > 0 &&
                          <TriangleAlertIcon className="h-3.5 w-3.5 text-rose-500" aria-label="Room discrepancy" />
                          }
                        </span>
                      </span>
                      <StatusBar stats={stats} />
                      <span className="mt-auto flex items-center justify-between text-[11px] text-ink-muted">
                        <span className="tabular-nums">
                          {stats.total} rooms · arr {stats.arrivals} · dep {stats.departures}
                        </span>
                        <ArrowRightIcon
                          className="h-3.5 w-3.5 text-brand transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true" />
                        
                      </span>
                    </button>
                  </li>);

              })}
            </ul>
          </section>);

      })}
    </div>);

}

function SummaryCard({
  label,
  value,
  caption,
  icon





}: {label: string;value: number;caption?: string;icon: React.ReactNode;}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 sm:px-3">
      <span className="flex shrink-0 items-center">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[10.5px] font-semibold uppercase tracking-wide text-ink-muted">
          {label}
        </span>
        {caption && <span className="block truncate text-[10.5px] text-ink-faint">{caption}</span>}
      </span>
      <span className="shrink-0 text-lg font-bold leading-none tabular-nums text-ink">{value}</span>
    </div>);

}

/** One proportional bar per HK state — reads faster than four number pills. */
function StatusBar({ stats }: {stats: Stats;}) {
  return (
    <HkRatioBar
      counts={{ Inspected: stats.inspected, Clean: stats.clean, Dirty: stats.dirty, TouchUp: stats.touchUp }} />);


}
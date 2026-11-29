import React from "react";
import { ArrowLeftRightIcon, BedSingleIcon, CalendarClockIcon, CalendarPlusIcon, ClipboardCheckIcon, FootprintsIcon, HistoryIcon, LogInIcon, LogOutIcon, SunIcon, TimerResetIcon, UserCheckIcon, UserSquareIcon, UserXIcon, BoxIcon } from "lucide-react";
import { movementRows, MovementRow } from "../../data/hotelStatus";
import { LinkCount, Panel, RowIcon } from "./Panel";
import { MovementTrend } from "./MovementTrend";
type Lane = {
  key: string;
  title: string;
  icon: BoxIcon;
  tone: string;
  rows: string[];
};

/* Lane colours reuse the system guest-status palette: Arriving teal, Due Out pink, In House brand. */
const arrivals: Lane = {
  key: 'arrivals',
  title: 'Arrivals',
  icon: LogInIcon,
  tone: 'bg-teal-50 text-teal-700',
  rows: ['Arrivals Expected', 'Pre-Assigned Rooms', 'Arrivals Actual', 'Same Day Reservations', 'Walk Ins']
};
const departures: Lane = {
  key: 'departures',
  title: 'Departures',
  icon: LogOutIcon,
  tone: 'bg-[#f472a2]/10 text-[#d6407e]',
  rows: ['Departure Expected', 'Departure Actual', 'Early Departures']
};
const inHouse: Lane = {
  key: 'stay',
  title: 'In House',
  icon: UserSquareIcon,
  tone: 'bg-brand-50 text-brand-700',
  rows: ['Current Occupied', 'Stay Over', 'Extended Stays', 'Day Rooms']
};

const lanes: Lane[] = [arrivals, departures, inHouse];
const rowIcons: Record<string, BoxIcon> = {
  'Departure Expected': CalendarClockIcon,
  'Departure Actual': UserXIcon,
  'Arrivals Expected': CalendarPlusIcon,
  'Pre-Assigned Rooms': ClipboardCheckIcon,
  'Arrivals Actual': UserCheckIcon,
  'Current Occupied': BedSingleIcon,
  'Stay Over': ArrowLeftRightIcon,
  'Extended Stays': HistoryIcon,
  'Early Departures': TimerResetIcon,
  'Day Rooms': SunIcon,
  'Same Day Reservations': CalendarPlusIcon,
  'Walk Ins': FootprintsIcon
};
const byLabel = (label: string) => movementRows.find((row) => row.label === label) as MovementRow;
const cols = 'grid grid-cols-[3.5rem_2.25rem] items-center gap-2 text-right';
function LaneBlock({
  lane,
  onOpen



}: {lane: Lane;onOpen: (row: MovementRow) => void;}) {
  return <section className="min-w-0">
      <header className="flex items-center gap-2 border-b border-slate-100 pb-1">
        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded ${lane.tone}`}>
          <lane.icon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <h4 className="text-[12px] font-semibold text-ink">{lane.title}</h4>
        <span className={`ml-auto text-[10px] font-semibold uppercase tracking-wide text-ink-faint ${cols}`}>
          <span>Rooms</span>
          <span>Pax</span>
        </span>
      </header>
      <ul>
        {lane.rows.map((label) => {
        const row = byLabel(label);
        return <li key={label} className="flex items-center gap-2 py-1">
              <RowIcon icon={rowIcons[label]} tone="bg-slate-50 text-ink-muted" />
              <span className="min-w-0 flex-1 truncate text-[12px] text-ink" title={label}>
                {label}
              </span>
              <span className={cols}>
                <LinkCount value={row.rooms} label={label} onClick={() => onOpen(row)} />
                <span className="text-[12px] tabular-nums text-ink-muted">{row.pax}</span>
              </span>
            </li>;
      })}
      </ul>
    </section>;
}

/** Movement panel — 4/6 split: data rows on the left, charts on the right stretched to the same height. */
export function MovementBoard({
  onOpen


}: {onOpen: (row: MovementRow) => void;}) {
  return <Panel title="Movement" subtitle="Today's arrivals, departures and in-house activity" icon={ArrowLeftRightIcon}>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:items-stretch">
        <div className="flex min-w-0 flex-col gap-2">
          {lanes.map((lane) => <LaneBlock key={lane.key} lane={lane} onOpen={onOpen} />)}
        </div>
        <MovementTrend />
      </div>
    </Panel>;
}
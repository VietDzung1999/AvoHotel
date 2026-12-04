import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

export type RailItem = {
  key: string;
  label: string;
  count: number;
  icon: React.ReactNode;
};

export type RailGroup = {
  title: string;
  items: RailItem[];
};

type RoomSummaryRailProps = {
  groups: RailGroup[];
  active?: string;
  activeFilters?: string[];
  expanded: boolean;
  onToggleExpanded: () => void;
  onSelect: (key: string) => void;
};

/** "Status Overview" rail: grouped counts that double as filters. Collapses to icons + numbers. */
export function RoomSummaryRail({ groups, active, activeFilters, expanded, onToggleExpanded, onSelect }: RoomSummaryRailProps) {
  return (
    <aside
      aria-label="Status overview"
      className={`hidden shrink-0 flex-col border-l border-slate-200 bg-white lg:flex ${expanded ? 'w-56' : 'w-[4.5rem]'}`}>
      
      <div
        className={`flex h-11 shrink-0 items-center border-b border-slate-200 ${
        expanded ? 'justify-between pl-3.5 pr-2' : 'justify-center'}`
        }>
        
        {expanded && <h2 className="truncate text-[14px] font-bold text-ink">Status Overview</h2>}
        <button
          type="button"
          onClick={onToggleExpanded}
          aria-label={expanded ? 'Collapse status overview' : 'Expand status overview'}
          aria-expanded={expanded}
          className="flex h-7 w-7 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-slate-100 hover:text-brand">
          
          {expanded ? <ChevronRightIcon className="h-4 w-4" /> : <ChevronLeftIcon className="h-4 w-4" />}
        </button>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-1.5">
        {groups.map((group, index) =>
        <section key={group.title} aria-label={group.title} className={index > 0 ? 'mt-2' : ''}>
            {expanded ?
          <h3 className="px-2 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
                {group.title}
              </h3> :

          index > 0 && <div className="mx-2 mb-1.5 h-px bg-slate-200" aria-hidden="true" />
          }
            <ul className="space-y-0.5">
              {group.items.map((item) => {
              const selected = activeFilters
                ? (item.key === 'all' ? activeFilters.length === 0 : activeFilters.includes(item.key))
                : active === item.key;
              return (
                <li key={item.key}>
                    <button
                    type="button"
                    onClick={() => onSelect(item.key)}
                    aria-pressed={selected}
                    title={item.label}
                    className={`flex w-full rounded-lg transition-colors ${
                    expanded ? 'items-center gap-2 px-2 py-1.5' : 'flex-col items-center gap-0.5 py-1.5'} ${
                    selected ? 'bg-brand-50 ring-1 ring-brand-300' : 'hover:bg-slate-50'}`}>
                    
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center">{item.icon}</span>
                      {expanded &&
                    <span className="min-w-0 flex-1 truncate text-left text-[12.5px] text-ink">{item.label}</span>
                    }
                      <span
                      className={`text-[12.5px] font-semibold tabular-nums ${selected ? 'text-brand-700' : 'text-ink'}`}>
                      
                        {item.count}
                      </span>
                    </button>
                  </li>);

            })}
            </ul>
          </section>
        )}
      </div>

      {expanded &&
      <p className="mx-2.5 mb-2.5 shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-center text-[11px] text-ink-muted">
          Tip: click a status to filter rooms
        </p>
      }
    </aside>);

}
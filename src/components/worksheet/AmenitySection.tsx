import React, { useState } from 'react';
import { SparklesIcon } from 'lucide-react';
import type { AmenitySetupLine, WorksheetRoom } from '../../data/worksheet';

type AmenitySectionProps = {
  room: WorksheetRoom;
  onOpenPosting: () => void;
};

type Tab = 'detail' | 'log';

function groupSetup(lines: AmenitySetupLine[]) {
  const groups: {name: string;lines: AmenitySetupLine[];}[] = [];
  lines.forEach((line) => {
    const group = groups.find((entry) => entry.name === line.group);
    if (group) group.lines.push(line);else
    groups.push({ name: line.group, lines: [line] });
  });
  return groups;
}

/** Amenities detail, posting log, extras borrowed and the return list for one room. */
export function AmenitySection({ room, onOpenPosting }: AmenitySectionProps) {
  const [tab, setTab] = useState<Tab>('detail');
  const groups = groupSetup(room.amenitySetup);

  return (
    <section aria-label="Amenity" className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <h3 className="text-[11.5px] font-bold uppercase tracking-wide text-slate-600">Amenity</h3>
        <button
          type="button"
          onClick={onOpenPosting}
          className="flex h-7 items-center gap-1.5 rounded-lg bg-brand px-2.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-brand-600">
          
          <SparklesIcon className="h-3.5 w-3.5" aria-hidden="true" />
          Amenity Posting
        </button>
      </header>

      <div className="px-2.5 py-2">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Amenity" className="flex gap-1 rounded-lg bg-slate-100 p-1">
            {(
            [
            { key: 'detail', label: `Amenities detail (${room.amenitySetup.length})` },
            { key: 'log', label: `History (${room.amenityLog.length})` }] as
            const).
            map((entry) =>
            <button
              key={entry.key}
              type="button"
              role="tab"
              aria-selected={tab === entry.key}
              onClick={() => setTab(entry.key)}
              className={`h-7 rounded-md px-2.5 text-[12px] font-semibold transition-colors ${
              tab === entry.key ? 'bg-white text-brand shadow-sm' : 'text-ink-muted hover:text-ink'}`
              }>
              
                {entry.label}
              </button>
            )}
          </div>
        </div>

        {tab === 'detail' ?
        <div className="overflow-hidden rounded-lg border border-slate-200">
            <div className="scroll-thin max-h-72 overflow-auto">
              <table className="w-full border-collapse text-left">
                <thead className="sticky top-0">
                  <tr>
                    {['Amenity', 'Unit', 'Setup', 'Posted'].map((head, index) =>
                  <th
                    key={head}
                    scope="col"
                    className={`whitespace-nowrap border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted ${
                    index >= 2 ? 'text-right' : 'text-left'}`
                    }>
                    
                        {head}
                      </th>
                  )}
                  </tr>
                </thead>
                <tbody>
                  {groups.map((group) =>
                <React.Fragment key={group.name}>
                      <tr>
                        <td colSpan={4} className="bg-brand-50/70 px-3 py-1.5 text-[11.5px] font-bold text-brand-700">
                          {group.name} <span className="font-medium text-ink-muted">({group.lines.length} items)</span>
                        </td>
                      </tr>
                      {group.lines.map((line) =>
                  <tr key={line.code} className="border-b border-slate-100 last:border-0">
                          <td className="px-3 py-1.5 text-[12.5px] text-ink">{line.name}</td>
                          <td className="px-3 py-1.5 text-[12px] text-ink-muted">{line.unit}</td>
                          <td className="px-3 py-1.5 text-right text-[12.5px] font-semibold tabular-nums text-brand">
                            {line.setup}
                          </td>
                          <td className="px-3 py-1.5 text-right text-[12.5px] tabular-nums text-ink">
                            {line.posted > 0 ? line.posted : '—'}
                          </td>
                        </tr>
                  )}
                    </React.Fragment>
                )}
                </tbody>
              </table>
            </div>
          </div> :
        room.amenityLog.length === 0 ?
        <p className="rounded-lg bg-slate-50 px-3 py-3 text-[12.5px] text-ink-muted">
            No amenity movement recorded.
          </p> :

        <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  {['Date', 'Time', 'Type', 'Item', 'Qty', 'By'].map((head) =>
                <th
                  key={head}
                  scope="col"
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  
                      {head}
                    </th>
                )}
                </tr>
              </thead>
              <tbody>
                {room.amenityLog.map((entry) =>
              <tr key={entry.id} className="border-b border-slate-100 last:border-0">
                    <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                      {entry.date}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink-muted">
                      {entry.time}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] font-semibold text-ink">
                      {entry.kind}
                    </td>
                    <td className="px-2.5 py-1.5 text-[12px] text-ink">{entry.item}</td>
                    <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] tabular-nums text-ink">
                      {entry.quantity}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-1.5 text-[12px] text-ink-muted">{entry.by}</td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
        }

        {room.amenityExtras.length > 0 &&
        <div className="mt-2.5">
            <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
              Extra items ({room.amenityExtras.length})
            </h4>
            <div className="overflow-hidden rounded-lg border border-slate-200">
              {
            <table className="w-full border-collapse text-left">
                  <thead>
                    <tr>
                      {['Extra item', 'Unit', 'Qty', 'Borrowed', 'Staff'].map((head, index) =>
                  <th
                    key={head}
                    scope="col"
                    className={`whitespace-nowrap border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted ${
                    index === 2 ? 'text-right' : 'text-left'}`
                    }>
                    
                          {head}
                        </th>
                  )}
                    </tr>
                  </thead>
                  <tbody>
                    {room.amenityExtras.map((line) =>
                <tr key={line.id} className="border-b border-slate-100 last:border-0">
                        <td className="px-3 py-1.5">
                          <span className="block text-[12.5px] font-semibold text-amber-700">{line.name}</span>
                          {line.note && <span className="block text-[11px] text-ink-muted">Note: {line.note}</span>}
                        </td>
                        <td className="px-3 py-1.5 text-[12px] text-ink-muted">{line.unit}</td>
                        <td className="px-3 py-1.5 text-right text-[12.5px] font-bold tabular-nums text-amber-700">
                          +{line.quantity}
                        </td>
                        <td className="whitespace-nowrap px-3 py-1.5 text-[12px] tabular-nums text-ink-muted">
                          {line.borrowedAt}
                        </td>
                        <td className="whitespace-nowrap px-3 py-1.5 text-[12px] text-ink-muted">{line.staff}</td>
                      </tr>
                )}
                  </tbody>
                </table>
            }
            </div>
          </div>
        }

        {room.amenityReturns.length > 0 &&
        <div className="mt-2.5">
            <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
              Return items ({room.amenityReturns.length})
            </h4>
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <ul>
                {room.amenityReturns.map((line) =>
              <li
                key={line.id}
                className="flex items-center gap-3 border-b border-slate-100 px-3 py-1.5 last:border-0">
                
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-ink">{line.name}</span>
                    <span className="shrink-0 text-[11.5px] tabular-nums text-ink-muted">Due {line.dueBy}</span>
                    <span className="shrink-0 text-[12.5px] font-bold tabular-nums text-ink">
                      {line.quantity} {line.unit}
                    </span>
                  </li>
              )}
              </ul>
            </div>
          </div>
        }
      </div>
    </section>);

}
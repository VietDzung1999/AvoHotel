import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2Icon, FilterIcon, SearchIcon } from 'lucide-react';
import { format } from 'date-fns';
import { hkRooms } from '../../data/hotelStatus';
import { DatePicker } from '../DatePicker';
import { DetailDrawer, DrawerTable, Pager } from './DetailDrawer';

const PAGE_SIZE = 20;

type HkRoomsDrawerProps = {label: string;count: number;onClose: () => void;};

const selectFields: {label: string;options: string[];}[] = [
{ label: 'Status', options: ['OD', 'VD', 'OC', 'VC', 'OI', 'VI', 'OOS'] },
{ label: 'Bld/Cruise', options: ['Main Building', 'Riverside Wing', 'AVO Cruise'] },
{ label: 'Wing', options: ['North', 'South'] },
{ label: 'Building', options: ['Main Building', 'Riverside Wing'] },
{ label: 'Room type', options: ['PRET', 'DLXT', 'PRED', 'DLXD', 'EXS'] },
{ label: 'Exposure', options: ['East', 'West'] },
{ label: 'Reservation Status', options: ['Arrival', 'In House', 'Due Out', 'Vacant'] }];


const fieldClass =
'h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-[12.5px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-100';

export function HkRoomsDrawer({ label, count, onClose }: HkRoomsDrawerProps) {
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [date, setDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [room, setRoom] = useState('');
  const [selects, setSelects] = useState<Record<string, string>>({});
  const [discrepancyOnly, setDiscrepancyOnly] = useState(false);
  const [page, setPage] = useState(1);

  const all = useMemo(() => hkRooms(label, count), [label, count]);
  const rows = useMemo(
    () =>
    all.filter((row) => {
      if (room && !row.room.includes(room.trim())) return false;
      if (selects['Status'] && row.status !== selects['Status']) return false;
      if (selects['Room type'] && row.type !== selects['Room type']) return false;
      if (selects['Building'] && row.building !== selects['Building']) return false;
      if (selects['Bld/Cruise'] && row.building !== selects['Bld/Cruise']) return false;
      if (selects['Exposure'] && row.exposure !== selects['Exposure']) return false;
      if (discrepancyOnly && !row.discrepancy) return false;
      return true;
    }),
    [all, room, selects, discrepancyOnly]
  );
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeCount = Object.values(selects).filter(Boolean).length + (room ? 1 : 0) + (discrepancyOnly ? 1 : 0);

  return (
    <DetailDrawer
      title={label}
      subtitle={`View detail ${label} with filters`}
      onClose={onClose}
      actions={
      <button
        type="button"
        onClick={() => setFiltersOpen((open) => !open)}
        aria-expanded={filtersOpen}
        className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold transition-colors ${
        filtersOpen ? 'border-brand-200 bg-white text-brand' : 'border-slate-200 bg-white text-ink hover:border-brand-300'}`
        }>
        
          <FilterIcon className="h-4 w-4" />
          Filter
          {activeCount > 0 &&
        <span className="rounded-full bg-brand px-1.5 text-[10.5px] tabular-nums text-white">{activeCount}</span>
        }
        </button>
      }
      footer={<Pager page={page} pageSize={PAGE_SIZE} total={rows.length} onPage={setPage} />}>
      
      <AnimatePresence initial={false}>
        {filtersOpen &&
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="shrink-0 overflow-hidden border-b border-slate-200">
          
            <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 p-4 md:grid-cols-3 lg:grid-cols-5">
              <div>
                <span className="mb-1 block text-[11.5px] font-medium text-ink-muted">Date</span>
                <DatePicker value={date} onChange={setDate} ariaLabel="Date" compact />
              </div>
              <label>
                <span className="mb-1 block text-[11.5px] font-medium text-ink-muted">Room</span>
                <span className="relative block">
                  <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                  value={room}
                  onChange={(event) => {
                    setRoom(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search"
                  className={`${fieldClass} pl-8`} />
                
                </span>
              </label>
              {selectFields.map((field) =>
            <label key={field.label}>
                  <span className="mb-1 block text-[11.5px] font-medium text-ink-muted">{field.label}</span>
                  <select
                value={selects[field.label] ?? ''}
                onChange={(event) => {
                  setSelects((prev) => ({ ...prev, [field.label]: event.target.value }));
                  setPage(1);
                }}
                className={fieldClass}>
                
                    <option value="">Select</option>
                    {field.options.map((option) =>
                <option key={option}>{option}</option>
                )}
                  </select>
                </label>
            )}
              <div>
                <span className="mb-1 block text-[11.5px] font-medium text-ink-muted">Discrepancy Only</span>
                <div role="radiogroup" aria-label="Discrepancy only" className="inline-flex h-9 rounded-lg bg-slate-100 p-0.5">
                  {[false, true].map((value) =>
                <button
                  key={String(value)}
                  type="button"
                  role="radio"
                  aria-checked={discrepancyOnly === value}
                  onClick={() => {
                    setDiscrepancyOnly(value);
                    setPage(1);
                  }}
                  className={`rounded-md px-3.5 text-[12px] font-semibold transition-colors ${
                  discrepancyOnly === value ? 'bg-white text-brand shadow-sm' : 'text-ink-muted hover:text-ink'}`
                  }>
                  
                      {value ? 'ON' : 'OFF'}
                    </button>
                )}
                </div>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
      <DrawerTable
        head={['Room', 'Type', 'Status', 'Last Dpt', 'Next Arr', 'Discry', 'OS', 'Building', 'View', 'Attribute', 'Exposure', 'HSKPP Notes']}>
        
        {visible.map((row) =>
        <tr key={row.room} className="text-ink hover:bg-brand-50/50">
            <td className="px-3 py-2 font-semibold tabular-nums">{row.room}</td>
            <td className="px-3 py-2">{row.type}</td>
            <td className="px-3 py-2 font-semibold">{row.status}</td>
            <td className="px-3 py-2 tabular-nums">{row.lastDpt}</td>
            <td className="px-3 py-2 tabular-nums">{row.nextArr}</td>
            <td className={`px-3 py-2 font-medium ${row.discrepancy ? 'text-red-600' : ''}`}>{row.discrepancy}</td>
            <td className="px-3 py-2">
              {row.os && <CheckCircle2Icon className="h-4 w-4 text-brand" aria-label="Out of service" />}
            </td>
            <td className="whitespace-nowrap px-3 py-2">{row.building}</td>
            <td className="px-3 py-2">{row.view}</td>
            <td className="px-3 py-2">{row.attribute}</td>
            <td className="px-3 py-2">{row.exposure}</td>
            <td className="max-w-[14rem] truncate px-3 py-2 text-ink-muted" title={row.notes}>
              {row.notes}
            </td>
          </tr>
        )}
        {visible.length === 0 &&
        <tr>
            <td colSpan={12} className="px-3 py-10 text-center text-[12.5px] text-ink-muted">
              No rooms match these filters.
            </td>
          </tr>
        }
      </DrawerTable>
    </DetailDrawer>);

}
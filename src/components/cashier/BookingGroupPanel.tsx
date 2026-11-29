import React from 'react';
import { UsersIcon } from 'lucide-react';
import { groupRooms } from '../../data/cashier';
import { useInspections } from '../../contexts/InspectionContext';
import { RequestCheckoutControl } from './RequestCheckoutControl';
import { InspectionStatusChip } from '../inspections/InspectionStatusChip';
import { notify } from '../notify';

type BookingGroupPanelProps = {
  groupId: string;
  groupName: string;
  selectedRoom: string | null;
  onSelectRoom: (roomNumber: string) => void;
};

/** Group booking summary with a one-click checkout request for every room in the group. */
export function BookingGroupPanel({ groupId, groupName, selectedRoom, onSelectRoom }: BookingGroupPanelProps) {
  const { requestFor, groupRequestFor, createRequest, cancelRequest } = useInspections();
  const rooms = groupRooms(groupId);
  const groupRequest = groupRequestFor(groupName);

  if (rooms.length < 2) return null;

  return (
    <section aria-label={`Booking group ${groupName}`} className="border-t border-slate-200 bg-white">
      <div className="flex items-center gap-2 px-4 py-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand ring-1 ring-brand-100">
          <UsersIcon className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-ink">{groupName}</p>
          <p className="text-[11px] text-ink-muted">{rooms.length} rooms in this booking</p>
        </div>
      </div>

      <ul className="max-h-40 overflow-y-auto border-t border-slate-100">
        {rooms.map((entry) => {
          const request = requestFor(entry.number);
          const active = entry.number === selectedRoom;
          return (
            <li key={entry.number}>
              <button
                type="button"
                onClick={() => onSelectRoom(entry.number)}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left transition-colors ${
                active ? 'bg-brand-50/60' : 'hover:bg-slate-50'}`
                }>
                
                <span className="text-[13px] font-semibold text-ink">{entry.number}</span>
                <span className="min-w-0 flex-1 truncate text-[11px] text-ink-muted">{entry.guest}</span>
                {request && request.status !== 'Cancelled' &&
                <span className="shrink-0">
                    <InspectionStatusChip request={request} compact />
                  </span>
                }
              </button>
            </li>);

        })}
      </ul>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5">
        <span className="text-[11px] text-ink-muted">Group checkout</span>
        <RequestCheckoutControl
          request={groupRequest}
          size="sm"
          label="Request Group"
          onRequest={() => {
            createRequest({
              room: rooms[0].number,
              rooms: rooms.map((entry) => entry.number),
              groupName,
              guest: rooms[0].guest,
              roomType: `Group booking · ${rooms.length} rooms`,
              folio: rooms[0].folio,
              confirmation: rooms[0].confirmation,
              guests: rooms.reduce((sum, entry) => sum + entry.guests.length, 0),
              floor: rooms[0].floor
            });
            notify.success({
              title: 'Group checkout requested',
              description: `${rooms.length} rooms sent to housekeeping.`
            });
          }}
          onCancel={(id) => {
            cancelRequest(id);
            notify.error({ title: 'Group request cancelled' });
          }} />
        
      </div>
    </section>);

}
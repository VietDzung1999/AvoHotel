import React from 'react';
import type { FutureStay, HistoryStay } from '../../data/guestProfiles';
import type { StayColumn } from './StayTable';

const stsTone: Record<FutureStay['sts'], string> = {
  RES: 'text-[#8c6635]',
  GTD: 'text-brand-700',
  TEN: 'text-amber-600'
};

export const futureColumns: StayColumn<FutureStay>[] = [
{ key: 'sts', label: 'Sts', render: (row) => <span className={`font-semibold ${stsTone[row.sts]}`}>{row.sts}</span> },
{ key: 'folio', label: 'Folio #', render: (row) => <span className="font-semibold text-brand-700">{row.folio}</span> },
{ key: 'arrival', label: 'Arrival', render: (row) => row.arrival },
{ key: 'departure', label: 'Departure', render: (row) => row.departure },
{ key: 'room', label: 'Room', render: (row) => <span className="font-semibold">{row.room}</span> },
{ key: 'shr', label: 'Shr', align: 'right', render: (row) => row.shr },
{ key: 'adult', label: '# Adult', align: 'right', render: (row) => row.adult },
{ key: 'child', label: '# Child', align: 'right', render: (row) => row.child },
{ key: 'rtype', label: 'RType', render: (row) => row.roomType },
{ key: 'rate', label: 'Rate', align: 'right', render: (row) => row.rate }];


export const historyColumns: StayColumn<HistoryStay>[] = [
{ key: 'folio', label: 'Folio #', render: (row) => <span className="font-semibold text-brand-700">{row.folio}</span> },
{ key: 'visit', label: 'Visit #', align: 'right', render: (row) => row.visit },
{ key: 'arrival', label: 'Arrival', render: (row) => row.arrival },
{ key: 'departure', label: 'Departure', render: (row) => row.departure },
{ key: 'room', label: 'Room', render: (row) => <span className="font-semibold">{row.room}</span> },
{ key: 'total', label: 'Total Rvn', align: 'right', render: (row) => <span className="font-semibold">{row.totalRvn}</span> },
{ key: 'roomRvn', label: 'Room Rvn', align: 'right', render: (row) => row.roomRvn },
{ key: 'fnb', label: 'F&B Rvn', align: 'right', render: (row) => row.fnbRvn },
{ key: 'other', label: 'Other Rvn', align: 'right', render: (row) => row.otherRvn }];
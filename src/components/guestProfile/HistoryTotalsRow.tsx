import React from 'react';
import { amountValue, formatAmount, stayNights, type HistoryStay } from '../../data/guestProfiles';

/** Totals footer for the History table: stays + nights, then each revenue column summed. */
export function HistoryTotalsRow({ rows }: {rows: HistoryStay[];}) {
  const nights = rows.reduce((total, row) => total + stayNights(row.arrival, row.departure), 0);
  const sum = (pick: (row: HistoryStay) => string) => formatAmount(rows.reduce((total, row) => total + amountValue(pick(row)), 0));
  const cell = 'whitespace-nowrap border-t-2 border-brand-100 bg-brand-50/60 px-3 py-2 text-right tabular-nums font-bold text-ink';
  return (
    <tr>
      <th scope="row" colSpan={5} className="border-t-2 border-brand-100 bg-brand-50/60 px-3 py-2 text-left text-[11.5px] font-semibold text-brand-700">
        Total · {rows.length} {rows.length === 1 ? 'stay' : 'stays'} · {nights} {nights === 1 ? 'night' : 'nights'}
      </th>
      <td className={`${cell} text-brand-700`}>{sum((row) => row.totalRvn)}</td>
      <td className={cell}>{sum((row) => row.roomRvn)}</td>
      <td className={cell}>{sum((row) => row.fnbRvn)}</td>
      <td className={cell}>{sum((row) => row.otherRvn)}</td>
      <td className="border-t-2 border-brand-100 bg-brand-50/60" aria-hidden="true" />
    </tr>);

}
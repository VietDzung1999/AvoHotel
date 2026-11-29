import React from 'react';
import type { FolioTransaction } from '../../data/cashier';

type FolioTableProps = {
  transactions: FolioTransaction[];
  selected: string[];
  onToggle: (id: string) => void;
  onToggleAll: () => void;
};

const columns = [
'Date',
'Code',
'Description',
'Ref #',
'Org Rm',
'Sub Amt',
'Debit',
'Credit',
'Tax',
'Inv Date',
'User',
'Comment'];


export function FolioTable({ transactions, selected, onToggle, onToggleAll }: FolioTableProps) {
  const allSelected = transactions.length > 0 && selected.length === transactions.length;

  return (
    <div className="scroll-hairline min-h-0 flex-1 overflow-auto">
      <table className="w-full min-w-[64rem] border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-white">
          <tr className="border-b border-slate-200">
            <th scope="col" className="w-10 px-3 py-2.5">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={onToggleAll}
                aria-label="Select all transactions"
                className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand-200" />
              
            </th>
            {columns.map((column) =>
            <th
              key={column}
              scope="col"
              className={`whitespace-nowrap px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-muted ${
              ['Sub Amt', 'Debit', 'Credit'].includes(column) ? 'text-right' : 'text-left'}`
              }>
              
                {column}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => {
            const checked = selected.includes(transaction.id);
            return (
              <tr
                key={transaction.id}
                className={`border-b border-slate-100 transition-colors ${
                checked ? 'bg-brand-50/50' : 'hover:bg-slate-50'}`
                }>
                
                <td className="px-3 py-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(transaction.id)}
                    aria-label={`Select transaction ${transaction.description}`}
                    className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand-200" />
                  
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-ink">{transaction.date}</td>
                <td className="px-3 py-2.5">
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600">
                    {transaction.code}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-ink">{transaction.description}</td>
                <td className="px-3 py-2.5 text-ink-muted tabular-nums">{transaction.ref}</td>
                <td className="px-3 py-2.5 text-ink-muted tabular-nums">{transaction.orgRoom}</td>
                <td className="px-3 py-2.5 text-right text-ink tabular-nums">
                  {transaction.subAmt.toLocaleString('en-US')}
                </td>
                <td className="px-3 py-2.5 text-right text-ink-faint tabular-nums">
                  {transaction.debit === null ? '–' : transaction.debit.toLocaleString('en-US')}
                </td>
                <td className="px-3 py-2.5 text-right text-ink-faint tabular-nums">
                  {transaction.credit === null ? '–' : transaction.credit.toLocaleString('en-US')}
                </td>
                <td className="px-3 py-2.5 text-ink-muted">{transaction.tax}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-ink-muted">{transaction.invDate}</td>
                <td className="px-3 py-2.5 text-ink-muted">{transaction.user}</td>
                <td className="px-3 py-2.5 text-ink-faint">{transaction.comment ?? '–'}</td>
              </tr>);

          })}
        </tbody>
      </table>
      {transactions.length === 0 &&
      <p className="py-16 text-center text-sm text-ink-muted">No transactions posted to this folio yet.</p>
      }
    </div>);

}
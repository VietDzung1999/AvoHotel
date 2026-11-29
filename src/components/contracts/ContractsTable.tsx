import React from 'react';
import { CheckCircle2Icon, CircleSlashIcon, SearchXIcon } from 'lucide-react';
import { formatContractDate, type AllotmentContract } from '../../data/contracts';

type ContractsTableProps = {
  contracts: AllotmentContract[];
  loading: boolean;
  onEdit: (contract: AllotmentContract) => void;
};

const columns = [
{ key: 'code', label: 'Contract Code', className: 'w-[150px]' },
{ key: 'description', label: 'Description', className: 'w-[300px]' },
{ key: 'partner', label: 'Partner', className: 'w-[240px]' },
{ key: 'validity', label: 'Validity Period', className: 'w-[220px]' },
{ key: 'status', label: 'Status', className: 'w-[110px]' }];


const statusMeta: Record<
  AllotmentContract['status'],
  {icon: React.ComponentType<{className?: string;}>;className: string;label: string;}> =
{
  active: { icon: CheckCircle2Icon, className: 'text-emerald-500', label: 'Active' },
  expired: { icon: CircleSlashIcon, className: 'text-ink-faint', label: 'Expired' }
};

export function ContractsTable({ contracts, loading, onEdit }: ContractsTableProps) {
  return (
    <div className="scroll-thin min-h-0 flex-1 overflow-auto">
      <table className="w-full min-w-[900px] border-collapse text-left">
        <thead className="sticky top-0 z-10">
          <tr className="bg-brand-50 shadow-[inset_0_-1px_0_0_#d8eef7]">
            {columns.map((column) =>
            <th
              key={column.key}
              scope="col"
              className={`bg-brand-50 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-brand-700 ${column.className}`}>
              
                {column.label}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {loading &&
          Array.from({ length: 7 }).map((_, rowIndex) =>
          <tr key={`skeleton-${rowIndex}`} className="border-b border-slate-100">
                {columns.map((column) =>
            <td key={column.key} className="px-4 py-5">
                    <div className="h-3 w-full max-w-[180px] animate-pulse rounded-full bg-slate-100" />
                  </td>
            )}
              </tr>
          )}

          {!loading && contracts.length === 0 &&
          <tr>
              <td colSpan={columns.length} className="px-4 py-20 text-center">
                <SearchXIcon className="mx-auto mb-3 h-8 w-8 text-ink-faint" aria-hidden="true" />
                <p className="text-sm font-semibold text-ink">No contracts found</p>
                <p className="mt-1 text-sm text-ink-muted">Try another keyword or a different date.</p>
              </td>
            </tr>
          }

          {!loading &&
          contracts.map((contract) => {
            const status = statusMeta[contract.status];
            const StatusIcon = status.icon;
            return (
              <tr
                key={contract.id}
                tabIndex={0}
                onClick={() => onEdit(contract)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onEdit(contract);
                  }
                }}
                aria-label={`Edit contract ${contract.code}`}
                className="cursor-pointer border-b border-slate-100 bg-white transition-colors even:bg-brand-50/50 hover:bg-brand-100/60 focus:bg-brand-100/70 focus:outline-none">
                
                  <td className="px-4 py-4 text-sm font-bold text-brand">{contract.code}</td>
                  <td className="px-4 py-4 text-sm font-medium uppercase text-ink">
                    <span className="line-clamp-2">{contract.description}</span>
                  </td>
                  <td className="px-4 py-4 text-sm text-ink">
                    <span className="block truncate" title={contract.partner}>
                      {contract.partner}
                    </span>
                    <span className="text-xs text-ink-muted">Code {contract.partnerCode}</span>
                  </td>
                  <td className="px-4 py-4 text-sm text-ink">
                    {formatContractDate(contract.from)} – {formatContractDate(contract.to)}
                  </td>
                  <td className="px-4 py-4">
                    <StatusIcon
                    className={`h-5 w-5 ${status.className}`}
                    aria-hidden="true"
                    role="presentation" />
                  
                    <span className="sr-only">{status.label}</span>
                  </td>
                </tr>);

          })}
        </tbody>
      </table>
    </div>);

}
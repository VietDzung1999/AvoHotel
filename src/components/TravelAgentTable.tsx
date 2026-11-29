import React from 'react';
import { EyeIcon, SearchXIcon } from 'lucide-react';
import type { TravelAgent } from '../data/travelAgents';

type TravelAgentTableProps = {
  agents: TravelAgent[];
  loading: boolean;
  onView: (agent: TravelAgent) => void;
  onEdit: (agent: TravelAgent) => void;
};

const columns = [
{ key: 'code', label: 'Code', className: 'w-[72px]' },
{ key: 'name', label: 'Name', className: 'w-[190px]' },
{ key: 'address', label: 'Address', className: 'w-[300px]' },
{ key: 'vat', label: 'VAT Code', className: 'w-[130px]' },
{ key: 'invoice', label: 'Invoice Name', className: 'w-[300px]' },
{ key: 'email', label: 'Email', className: 'w-[240px]' },
{ key: 'tel', label: 'Tel/Fax', className: 'w-[150px]' },
{ key: 'action', label: 'Action', className: 'w-[80px]' }];


function Empty({ value }: {value?: string;}) {
  if (value && value.trim().length > 0) return <>{value}</>;
  return <span className="text-ink-faint">–</span>;
}

export function TravelAgentTable({ agents, loading, onView, onEdit }: TravelAgentTableProps) {
  return (
    <div className="scroll-thin min-h-0 flex-1 overflow-auto">
      <table className="w-full min-w-[1200px] border-collapse text-left">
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
          Array.from({ length: 8 }).map((_, rowIndex) =>
          <tr key={`skeleton-${rowIndex}`} className="border-b border-slate-100">
                {columns.map((column) =>
            <td key={column.key} className="px-4 py-5">
                    <div className="h-3 w-full max-w-[180px] animate-pulse rounded-full bg-slate-100" />
                  </td>
            )}
              </tr>
          )}

          {!loading && agents.length === 0 &&
          <tr>
              <td colSpan={columns.length} className="px-4 py-20 text-center">
                <SearchXIcon className="mx-auto mb-3 h-8 w-8 text-ink-faint" aria-hidden="true" />
                <p className="text-sm font-semibold text-ink">No travel agents found</p>
                <p className="mt-1 text-sm text-ink-muted">Try a different keyword or reset your filters.</p>
              </td>
            </tr>
          }

          {!loading &&
          agents.map((agent) =>
          <tr
            key={agent.code}
            tabIndex={0}
            onClick={() => onEdit(agent)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onEdit(agent);
              }
            }}
            aria-label={`Edit ${agent.name}`}
            className="group cursor-pointer border-b border-slate-100 bg-white transition-colors even:bg-brand-50/50 hover:bg-brand-100/60 focus:bg-brand-100/70 focus:outline-none">
            
                <td className="px-4 py-4 text-sm font-bold tabular-nums text-brand">{agent.code}</td>
                <td className="px-4 py-4 text-sm font-semibold uppercase text-ink">
                  <span className="line-clamp-2">{agent.name}</span>
                  {agent.status === 'inactive' &&
              <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                      Inactive
                    </span>
              }
                </td>
                <td className="max-w-[300px] px-4 py-4 text-sm text-ink">
                  <span className="block truncate" title={agent.address || undefined}>
                    <Empty value={agent.address} />
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-ink">
                  <Empty value={agent.vatCode} />
                </td>
                <td className="max-w-[300px] px-4 py-4 text-sm text-ink">
                  <span className="block truncate" title={agent.invoiceName || undefined}>
                    <Empty value={agent.invoiceName} />
                  </span>
                </td>
                <td className="max-w-[240px] px-4 py-4 text-sm">
                  {agent.emails.length === 0 ?
              <span className="text-ink-faint">–</span> :

              <div className="space-y-0.5">
                      {agent.emails.map((email) =>
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="block truncate text-brand hover:underline"
                  title={email}>
                  
                          {email}
                        </a>
                )}
                    </div>
              }
                </td>
                <td className="px-4 py-4 text-sm text-ink">
                  <Empty value={agent.tel} />
                  {agent.fax && <span className="block text-xs text-ink-muted">Fax {agent.fax}</span>}
                </td>
                <td className="px-4 py-4">
                  <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onView(agent);
                }}
                aria-label={`View details for ${agent.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-brand-100 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand-200">
                
                    <EyeIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </button>
                </td>
              </tr>
          )}
        </tbody>
      </table>
    </div>);

}
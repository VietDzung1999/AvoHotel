import React, { useState } from 'react';
import { toast } from 'sonner';
import { PlusIcon, PrinterIcon, ReceiptTextIcon } from 'lucide-react';
import { Checkbox } from '../Checkbox';
import { SectionCard } from './SectionCard';
import { MinibarDetailTable } from './MinibarDetailTable';
import { useMediaQuery } from '../useIsDesktop';
import { formatVndAmount, type HkBooking, type MinibarLine, type MinibarPost } from '../../data/hkPosting';

type MinibarPanelsProps = {
  booking: HkBooking | null;
  openPosts: MinibarPost[];
  lines: MinibarLine[];
  selectedPost: MinibarPost | null;
  onSelectPost: (post: MinibarPost | null) => void;
};

/** The posting pair: side by side rows on wide screens, tabbed on narrow ones. */
export function MinibarPanels({ booking, openPosts, lines, selectedPost, onSelectPost }: MinibarPanelsProps) {
  const openTotal = openPosts.reduce((sum, post) => sum + post.amount, 0);
  const isWide = useMediaQuery('(min-width: 1280px)');
  const [tab, setTab] = useState<'posted' | 'detail'>('posted');

  const postedCard =
  <SectionCard title="List Of Mini Bar Item Posted" className="min-h-[13rem]">
      <div className="scroll-thin min-h-0 flex-1 overflow-auto">
        <table className="w-full min-w-[460px] border-collapse text-left">
          <thead className="sticky top-0 z-10">
            <tr className="bg-brand-100">
              {['Date', 'RefNum', 'Amount', 'FOC', 'Comment'].map((label) =>
            <th
              key={label}
              scope="col"
              className="whitespace-nowrap border-b-2 border-brand-300 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-brand-800">
              
                  {label}
                </th>
            )}
            </tr>
          </thead>
          <tbody>
            {openPosts.length === 0 ?
          <tr>
                <td colSpan={5} className="px-4 py-8 text-center">
                  <ReceiptTextIcon
                className="mx-auto mb-1.5 h-6 w-6 text-ink-faint"
                strokeWidth={1.5}
                aria-hidden="true" />
              
                  <span className="block text-xs text-ink-muted">
                    {booking ?
                'No open minibar posting for this booking — the folio is already closed.' :
                'Select a booking to see its open minibar postings.'}
                  </span>
                </td>
              </tr> :

          openPosts.map((post) => {
            const isSelected = selectedPost?.id === post.id;
            return (
              <tr
                key={post.id}
                role="button"
                tabIndex={0}
                aria-label={`Highlight minibar items of posting ${post.refNum}`}
                onClick={() => onSelectPost(isSelected ? null : post)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectPost(isSelected ? null : post);
                  }
                }}
                className={`cursor-pointer border-b border-slate-300 outline-none transition-colors duration-150 ease-out focus-visible:bg-brand-100 ${
                isSelected ? 'bg-brand-100' : 'bg-white hover:bg-brand-50'}`
                }>
                
                    <td className="whitespace-nowrap px-3 py-1.5 text-[13px] tabular-nums text-ink">{post.date}</td>
                    <td className="whitespace-nowrap px-3 py-1.5 text-[13px] tabular-nums text-ink">{post.refNum}</td>
                    <td className="whitespace-nowrap px-3 py-1.5 text-[13px] font-semibold tabular-nums text-ink">
                      {formatVndAmount(post.amount)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5">
                      <Checkbox
                    checked={post.foc}
                    label={`Complimentary posting ${post.refNum}`}
                    onChange={() => toast.success(`FOC updated for posting ${post.refNum}`)}
                    onClick={(event) => event.stopPropagation()} />
                  
                    </td>
                    <td className="px-3 py-1.5 text-[13px] text-ink-muted">{post.comment}</td>
                  </tr>);

          })
          }
          </tbody>
        </table>
      </div>

      <footer className="flex flex-wrap items-center gap-1.5 border-t border-slate-200 px-3 py-1.5">
        <button
        type="button"
        disabled={!booking}
        onClick={() => booking && toast.success(`New minibar post started for room ${booking.room}`)}
        className="flex h-7 items-center gap-1 rounded-lg bg-brand px-2.5 text-[11px] font-semibold text-white transition-colors duration-150 ease-out hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-ink-faint">
        
          <PlusIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          New Post
        </button>
        <button
        type="button"
        disabled={!booking}
        onClick={() => toast.success('Minibar posting list sent to printer')}
        className="flex h-7 items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2 text-[11px] font-semibold text-sky-700 transition-colors duration-150 ease-out hover:bg-sky-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-ink-faint">
        
          <PrinterIcon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Print
        </button>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] text-ink-muted">
          Open total
          <span className="text-[13px] font-bold tabular-nums text-ink">{formatVndAmount(openTotal)}</span>
        </span>
      </footer>
    </SectionCard>;


  const detailCard =
  <MinibarDetailTable
    lines={lines}
    room={booking?.room}
    highlightPostId={selectedPost?.id}
    className="min-h-[13rem]" />;



  if (isWide) {
    return (
      <div className="grid min-h-0 flex-1 grid-rows-2 gap-2.5">
        {postedCard}
        {detailCard}
      </div>);

  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 gap-1 border-b border-slate-200">
        {(
        [
        { key: 'posted', label: 'Posted items' },
        { key: 'detail', label: 'Minibar detail' }] as
        const).
        map((entry) =>
        <button
          key={entry.key}
          type="button"
          onClick={() => setTab(entry.key)}
          aria-current={tab === entry.key ? 'true' : undefined}
          className={`flex-1 rounded-t-lg border-b-2 px-3 py-2 text-[13px] font-semibold transition-colors duration-150 ease-out ${
          tab === entry.key ?
          'border-brand bg-brand-50 text-brand' :
          'border-transparent text-ink-muted hover:text-ink'}`
          }>
          
            {entry.label}
          </button>
        )}
      </div>
      <div className="flex min-h-0 flex-1 flex-col pt-2.5 [&>section]:flex-1">
        {tab === 'posted' ? postedCard : detailCard}
      </div>
    </div>);

}
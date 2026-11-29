import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontalIcon, XIcon } from 'lucide-react';
import { stockStatus, type StockItem } from '../../data/amenityStock';
import { StockStatusChip } from './StockStatusChip';
import { StockItemDetail } from './StockItemDetail';

type StockItemDrawerProps = {
  item: StockItem;
  onClose: () => void;
};

const ease = [0.23, 1, 0.32, 1] as const;

/** Item detail slides in from the right so the inventory list keeps its context. */
export function StockItemDrawer({ item, onClose }: StockItemDrawerProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <>
      <motion.div
        key="stock-drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease }}
        onClick={onClose}
        className="fixed inset-x-0 bottom-0 top-[104px] z-40 bg-ink/40 xl:top-16" />
      
      <motion.aside
        key="stock-drawer"
        role="dialog"
        aria-label={`Stock detail for ${item.name}`}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.28, ease }}
        className="fixed bottom-0 right-0 top-[104px] z-50 flex w-full max-w-[47rem] flex-col bg-white shadow-2xl xl:top-16">
        
        <header className="flex shrink-0 items-center gap-3 border-b border-brand-100 bg-brand-50 px-4 py-2.5">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[15px] font-bold text-ink">{item.name}</h2>
            <p className="mt-0.5 truncate text-[11.5px] text-ink-muted">
              {item.code} · {item.category} · {item.unit}
            </p>
          </div>
          <StockStatusChip status={stockStatus(item)} />
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              aria-label="More actions"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
              
              <MoreHorizontalIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close stock detail"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-ink">
              
              <XIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="scroll-thin flex min-h-0 flex-1 flex-col overflow-y-auto">
          <StockItemDetail item={item} />
        </div>
      </motion.aside>
    </>);

}
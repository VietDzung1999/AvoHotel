import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchIcon, SlidersHorizontalIcon, XIcon, FileSpreadsheetIcon } from 'lucide-react';
import { format } from 'date-fns';
import {
  adjustedQty,
  amenityStockItems,
  closingStock,
  currentStock,
  returnedQty,
  stockStatus,
  type StockItem,
  type StockStatus } from
'../../data/amenityStock';
import { StockSummary } from './StockSummary';
import { StockTable } from './StockTable';
import { StockCardList } from './StockCardList';
import { StockFiltersPanel, emptyStockFilters, countActiveFilters, type StockFilters } from './StockFiltersPanel';
import { StockItemDrawer } from './StockItemDrawer';
import { PeriodNavigator, formatPeriod, type StockPeriod } from './PeriodNavigator';
import { NewStockMenu, type NewStockAction } from './NewStockMenu';
import { useIsDesktop } from '../useIsDesktop';
import { notify } from '../notify';
import { downloadCsv } from '../../utils/exportCsv';

const severity: Record<StockStatus, number> = {
  'Out of Stock': 0,
  Low: 1,
  Safety: 2
};

const actionLabels: Record<NewStockAction, string> = {
  receiving: 'New Receiving',
  issue: 'New Issue & Handover',
  transfer: 'New Transfer',
  adjustment: 'New Adjustment'
};

const ease = [0.23, 1, 0.32, 1] as const;

type InventoryScreenProps = {
  onOpenDetail: (item: StockItem) => void;
};

/** Screen 1 — the central stock overview and entry point of the module. */
export function InventoryScreen({ onOpenDetail }: InventoryScreenProps) {
  const isDesktop = useIsDesktop();
  const items = amenityStockItems;
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [period, setPeriod] = useState<StockPeriod>(() => ({ from: new Date(), to: new Date() }));
  const [quickStatus, setQuickStatus] = useState<StockStatus | null>(null);
  const [filters, setFilters] = useState<StockFilters>(emptyStockFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [drawerItem, setDrawerItem] = useState<StockItem | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!filtersOpen || !isDesktop) return;
    const handleClick = (event: MouseEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) setFiltersOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [filtersOpen, isDesktop]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const counts = useMemo(() => {
    const base: Record<StockStatus, number> = { Safety: 0, Low: 0, 'Out of Stock': 0 };
    items.forEach((item) => {
      base[stockStatus(item)] += 1;
    });
    return base;
  }, [items]);

  const visibleItems = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.
    filter((item) => {
      const status = stockStatus(item);
      if (term && !item.name.toLowerCase().includes(term) && !item.code.toLowerCase().includes(term)) return false;
      if (quickStatus && status !== quickStatus) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(item.category)) return false;
      if (filters.locations.length > 0 && !filters.locations.includes(item.store)) return false;
      return true;
    }).
    sort((a, b) => {
      const bySeverity = severity[stockStatus(a)] - severity[stockStatus(b)];
      if (bySeverity !== 0) return bySeverity;
      return a.name.localeCompare(b.name);
    });
  }, [items, query, quickStatus, filters]);

  const activeFilterCount = countActiveFilters(filters);

  const exportToExcel = () => {
    downloadCsv(
      `Inventory_${format(period.from, 'yyyyMMdd')}-${format(period.to, 'yyyyMMdd')}.csv`,
      [
      'Item',
      'Code',
      'Category',
      'Unit',
      'Location',
      'Opening',
      'Received',
      'Issued',
      'Returned',
      'Adjusted',
      'Closing',
      'Current',
      'Status'],

      visibleItems.map((item) => [
      item.name,
      item.code,
      item.category,
      item.unit,
      item.store,
      item.opening,
      item.received,
      item.issued,
      returnedQty(item),
      adjustedQty(item),
      closingStock(item),
      currentStock(item),
      stockStatus(item)]
      )
    );
    notify.success({
      title: 'Inventory exported',
      description: `${visibleItems.length} items · ${formatPeriod(period)}`
    });
  };

  const startNew = (action: NewStockAction) =>
  notify.success({
    title: actionLabels[action],
    description: 'The creation flow is designed in the next stage.'
  });

  const openItem = (item: StockItem) => {
    setDrawerItem(item);
    onOpenDetail(item);
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col gap-2.5 overflow-hidden px-2.5 py-3 sm:px-5 sm:py-4">
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <div className="mr-auto min-w-0">
          <h1 className="text-base font-bold tracking-tight text-ink sm:text-lg xl:text-xl">Inventory</h1>
          <p className="mt-0.5 text-[11px] text-ink-muted sm:text-xs">Stock overview at a glance.</p>
        </div>

        <PeriodNavigator value={period} onChange={setPeriod} />

        <div className="flex items-center gap-2">
          <AnimatePresence initial={false} mode="wait">
            {searchOpen ?
            <motion.div
              key="search-field"
              initial={{ width: 36, opacity: 0 }}
              animate={{ width: 232, opacity: 1 }}
              exit={{ width: 36, opacity: 0 }}
              transition={{ duration: 0.18, ease }}
              className="relative overflow-hidden">
              
                <SearchIcon
                className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                aria-hidden="true" />
              
                <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onBlur={() => {
                  if (!query) setSearchOpen(false);
                }}
                placeholder="Search item name or code"
                aria-label="Search item name or code"
                className="h-9 w-full rounded-lg border border-brand bg-white pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-brand-100" />
              
                <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchOpen(false);
                }}
                aria-label="Close search"
                className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink">
                
                  <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div> :

            <motion.button
              key="search-button"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease }}
              onClick={() => setSearchOpen(true)}
              aria-label="Search inventory"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:border-brand-200 hover:text-brand">
              
                <SearchIcon className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            }
          </AnimatePresence>

          <div className="relative" ref={filtersRef}>
            <button
              type="button"
              onClick={() => setFiltersOpen((value) => !value)}
              aria-expanded={filtersOpen}
              aria-haspopup="dialog"
              aria-label="Filters"
              className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-[13px] font-semibold transition-colors ${
              filtersOpen || activeFilterCount > 0 ?
              'border-brand bg-brand-50 text-brand' :
              'border-slate-200 bg-white text-ink-muted hover:border-brand-200 hover:text-ink'}`
              }>
              
              <SlidersHorizontalIcon className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 &&
              <span className="flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                  {activeFilterCount}
                </span>
              }
            </button>
            <StockFiltersPanel
              open={filtersOpen}
              filters={filters}
              onChange={setFilters}
              onClose={() => setFiltersOpen(false)} />
            
          </div>

          <button
            type="button"
            onClick={exportToExcel}
            aria-label="Export to Excel"
            title="Export to Excel"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-muted transition-colors hover:border-brand-200 hover:text-brand">
            
            <FileSpreadsheetIcon className="h-4 w-4" aria-hidden="true" />
          </button>

          <NewStockMenu onSelect={startNew} />
        </div>
      </div>

      <StockSummary total={items.length} counts={counts} active={quickStatus} onSelect={setQuickStatus} />

      <div className="-mb-1 flex shrink-0 flex-wrap items-center justify-between gap-2 px-0.5">
        <h2 className="text-[13px] font-semibold text-ink">
          Stock on hand
          <span className="ml-2 font-normal text-ink-muted">{formatPeriod(period)}</span>
        </h2>
        <div className="flex items-center gap-2">
          {(activeFilterCount > 0 || quickStatus || query) &&
          <button
            type="button"
            onClick={() => {
              setFilters(emptyStockFilters);
              setQuickStatus(null);
              setQuery('');
            }}
            className="text-[11px] font-semibold text-brand transition-colors hover:text-brand-700">
            
              Reset
            </button>
          }
          <span className="text-[11.5px] tabular-nums text-ink-muted">
            <span className="font-semibold text-ink">{visibleItems.length}</span> of {items.length} items
          </span>
        </div>
      </div>

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-300 bg-white">

        {isDesktop ?
        <StockTable items={visibleItems} selectedCode={drawerItem?.code ?? null} onSelect={openItem} /> :

        <StockCardList items={visibleItems} selectedCode={drawerItem?.code ?? null} onSelect={openItem} />
        }
      </section>

      <AnimatePresence>
        {drawerItem &&
        <StockItemDrawer key={drawerItem.code} item={drawerItem} onClose={() => setDrawerItem(null)} />
        }
      </AnimatePresence>
    </div>);

}
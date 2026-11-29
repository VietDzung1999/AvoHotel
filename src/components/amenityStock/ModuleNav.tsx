import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PackageIcon,
  PackageSearchIcon,
  ArrowDownToLineIcon,
  ArrowUpFromLineIcon,
  BedDoubleIcon,
  RulerIcon,
  ScaleIcon,
  HistoryIcon,
  GitBranchIcon,
  MenuIcon,
  XIcon,
  ChevronRightIcon,
  ChevronLeftIcon } from
'lucide-react';
import { stockMenuGroups, stockScreens, type StockScreenKey } from '../../data/amenityStockNav';

const ease = [0.23, 1, 0.32, 1] as const;

const icons: Record<StockScreenKey, React.ElementType> = {
  inventory: PackageIcon,
  'stock-detail': PackageSearchIcon,
  'stock-receiving': ArrowDownToLineIcon,
  'issue-handover': ArrowUpFromLineIcon,
  consumption: BedDoubleIcon,
  'consumption-standard': RulerIcon,
  reconciliation: ScaleIcon,
  'stock-movement': HistoryIcon,
  'module-map': GitBranchIcon
};

export function ScreenIcon({ screen, className }: {screen: StockScreenKey;className?: string;}) {
  const Icon = icons[screen];
  return <Icon className={className} aria-hidden={true} />;
}

type NavProps = {
  active: StockScreenKey;
  onSelect: (screen: StockScreenKey) => void;
};

/**
 * Module navigation: full hierarchy on laptop, icon rail on tablet.
 * Stock Detail is indented because it is opened from Inventory, not browsed to.
 */
export function ModuleNav({ active, onSelect }: NavProps) {
  const [collapsed, setCollapsed] = useState(false);
  // Labels only show on laptop and when the menu is expanded.
  const showLg = collapsed ? 'hidden' : 'hidden lg:block';
  const showLgInline = collapsed ? 'hidden' : 'hidden lg:inline';
  const justify = collapsed ? 'md:justify-center' : 'md:justify-center lg:justify-start';

  return (
    <nav
      aria-label="Amenity Stock Management"
      className={`hidden shrink-0 flex-col border-r border-slate-200 bg-white md:flex md:w-[3.75rem] ${
      collapsed ? '' : 'lg:w-56'}`
      }>
      
      <div
        className={`flex h-14 shrink-0 items-center gap-2 border-b border-slate-100 px-3 ${
        collapsed ? 'justify-center' : 'lg:px-4'}`
        }>
        
        <span
          className={`h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand ${
          collapsed ? 'hidden' : 'flex lg:flex'}`
          }>
          
          <PackageIcon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className={`min-w-0 flex-1 ${showLg}`}>
          <span className="block truncate text-[13px] font-bold leading-tight text-ink">Amenity Stock</span>
          <span className="block truncate text-[10px] text-ink-faint">Management</span>
        </span>
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          aria-expanded={!collapsed}
          title={collapsed ? 'Expand menu' : 'Collapse menu'}
          className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-slate-100 hover:text-brand lg:flex">
          
          {collapsed ? <ChevronRightIcon className="h-4 w-4" /> : <ChevronLeftIcon className="h-4 w-4" />}
        </button>
      </div>

      <div className={`scroll-thin min-h-0 flex-1 overflow-y-auto px-2 py-2 ${collapsed ? '' : 'lg:px-2.5'}`}>
        {stockMenuGroups.map((group) =>
        <div key={group.title} className="mb-2 last:mb-0">
            <p className={`mb-1 px-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-faint ${showLg}`}>
              {group.title}
            </p>
            <div className={`mb-1.5 h-px bg-slate-100 ${collapsed ? '' : 'lg:hidden'}`} aria-hidden="true" />
            <ul className="space-y-0.5">
              {group.screens.map((key) => {
              const screen = stockScreens[key];
              const isActive = active === key;
              return (
                <li key={key}>
                    <button
                    type="button"
                    onClick={() => onSelect(key)}
                    aria-current={isActive ? 'page' : undefined}
                    title={screen.label}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[12.5px] font-medium transition-colors ${justify} ${
                    isActive ?
                    'bg-brand-50 text-brand-700' :
                    'text-ink-muted hover:bg-slate-50 hover:text-ink'}`
                    }>
                    
                      <ScreenIcon
                      screen={key}
                      className={`h-4 w-4 shrink-0 ${isActive ? 'text-brand' : 'text-ink-faint'}`} />
                    
                      <span className={`truncate ${showLgInline}`}>{screen.menuLabel}</span>
                    </button>
                  </li>);

            })}
            </ul>
          </div>
        )}
      </div>

      <div className={`shrink-0 border-t border-slate-100 p-2 ${collapsed ? '' : 'lg:p-2.5'}`}>
        <button
          type="button"
          onClick={() => onSelect('module-map')}
          aria-current={active === 'module-map' ? 'page' : undefined}
          title="Module map"
          className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-[12.5px] font-medium transition-colors ${justify} ${
          active === 'module-map' ? 'bg-brand-50 text-brand-700' : 'text-ink-muted hover:bg-slate-50 hover:text-ink'}`
          }>
          
          <ScreenIcon
            screen="module-map"
            className={`h-4 w-4 shrink-0 ${active === 'module-map' ? 'text-brand' : 'text-ink-faint'}`} />
          
          <span className={`truncate ${showLgInline}`}>Module map</span>
        </button>
      </div>
    </nav>);

}

type MobileNavProps = NavProps & {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

/** Mobile keeps the same architecture, folded into a bar plus a full-screen menu. */
export function ModuleNavMobile({ active, onSelect, open, onOpen, onClose }: MobileNavProps) {
  const priority = (['inventory', 'issue-handover', 'consumption', 'reconciliation'] as StockScreenKey[]).filter(
    (key) => key !== active
  );

  return (
    <>
      <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-2.5 py-2 md:hidden">
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-200 hover:text-brand">
          
          <MenuIcon className="h-4 w-4" aria-hidden="true" />
          Menu
        </button>
        <div className="scroll-hairline flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
          <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 py-1.5 text-[12.5px] font-semibold text-brand-700">
            <ScreenIcon screen={active} className="h-3.5 w-3.5 text-brand" />
            {stockScreens[active].menuLabel}
          </span>
          {priority.map((key) =>
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className="shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-ink-muted transition-colors hover:text-ink">
            
              {stockScreens[key].menuLabel}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open &&
        <>
            <motion.div
            key="module-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/40 md:hidden" />
          
            <motion.div
            key="module-nav-drawer"
            role="dialog"
            aria-label="Amenity Stock menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.26, ease }}
            className="fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-xs flex-col bg-white shadow-2xl md:hidden">
            
              <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink">Amenity Stock</p>
                  <p className="truncate text-[11px] text-ink-faint">Management</p>
                </div>
                <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink">
                
                  <XIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-3 py-3">
                {stockMenuGroups.map((group) =>
              <div key={group.title} className="mb-3 last:mb-0">
                    <p className="mb-1 px-1 text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
                      {group.title}
                    </p>
                    <ul>
                      {group.screens.map((key) => {
                    const screen = stockScreens[key];
                    const isActive = active === key;
                    return (
                      <li key={key}>
                            <button
                          type="button"
                          onClick={() => onSelect(key)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-2.5 text-left transition-colors ${
                          screen.nested ? 'pl-7' : ''} ${
                          isActive ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-slate-50'}`}>
                          
                              <ScreenIcon
                            screen={key}
                            className={`h-4 w-4 shrink-0 ${isActive ? 'text-brand' : 'text-ink-faint'}`} />
                          
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[13px] font-semibold">{screen.label}</span>
                                <span className="block truncate text-[11px] text-ink-muted">{screen.description}</span>
                              </span>
                              <ChevronRightIcon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
                            </button>
                          </li>);

                  })}
                    </ul>
                  </div>
              )}
              </div>

              <div className="shrink-0 border-t border-slate-200 p-3">
                <button
                type="button"
                onClick={() => onSelect('module-map')}
                className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2.5 text-left text-[13px] font-semibold text-ink transition-colors hover:bg-slate-50">
                
                  <ScreenIcon screen="module-map" className="h-4 w-4 text-ink-faint" />
                  Module map
                </button>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </>);

}
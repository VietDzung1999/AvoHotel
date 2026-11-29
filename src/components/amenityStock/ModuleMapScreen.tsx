import React from 'react';
import { ArrowRightIcon, CornerDownRightIcon } from 'lucide-react';
import { stockFlows, stockLifecycle, stockMenuGroups, stockScreens, type StockScreenKey } from '../../data/amenityStockNav';
import { ScreenIcon } from './ModuleNav';

type ModuleMapScreenProps = {
  onNavigate: (key: StockScreenKey) => void;
};

/** Reference view: how the eight screens relate and how stock travels between them. */
export function ModuleMapScreen({ onNavigate }: ModuleMapScreenProps) {
  return (
    <div className="scroll-thin h-full overflow-y-auto px-2.5 py-3 sm:px-5 sm:py-4">
      <header className="border-b border-slate-200 pb-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">Amenity Stock Management</p>
        <h1 className="mt-1 text-lg font-bold tracking-tight text-ink xl:text-xl">Module map</h1>
        <p className="mt-1 max-w-3xl text-[13px] leading-relaxed text-ink-muted">
          One module for housekeeping stock — amenities, linen, minibar, laundry, chemicals and supplies — covering the
          full lifecycle from receiving to audit.
        </p>
        <ol className="mt-3 flex flex-wrap items-center gap-y-1.5">
          {stockLifecycle.map((stage, index) =>
          <li key={stage} className="flex items-center">
              <span className="text-[12px] font-semibold text-ink">{stage}</span>
              {index < stockLifecycle.length - 1 &&
            <ArrowRightIcon className="mx-1.5 h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
            }
            </li>
          )}
        </ol>
      </header>

      <section aria-labelledby="hierarchy-heading" className="border-b border-slate-200 py-4">
        <h2 id="hierarchy-heading" className="text-[13px] font-semibold text-ink">
          Screen hierarchy
        </h2>
        <p className="mt-0.5 text-[12px] text-ink-muted">
          Four menu groups, eight screens. Stock Detail is opened from Inventory rather than browsed to.
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stockMenuGroups.map((group) =>
          <div key={group.title} className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-brand">{group.title}</p>
              <div className="mt-1.5 h-px bg-brand-200" aria-hidden="true" />
              <ul className="mt-1.5 space-y-1">
                {group.screens.map((key) => {
                const screen = stockScreens[key];
                return (
                  <li key={key} className={screen.nested ? 'pl-4' : ''}>
                      <button
                      type="button"
                      onClick={() => onNavigate(key)}
                      className="group flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-brand-50">
                      
                        {screen.nested ?
                      <CornerDownRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" /> :

                      <ScreenIcon screen={key} className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      }
                        <span className="min-w-0">
                          <span className="block text-[12.5px] font-semibold leading-snug text-ink">
                            {screen.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-ink-muted">
                            {screen.description}
                          </span>
                        </span>
                      </button>
                    </li>);

              })}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="flows-heading" className="py-4">
        <h2 id="flows-heading" className="text-[13px] font-semibold text-ink">
          Primary flows
        </h2>
        <p className="mt-0.5 text-[12px] text-ink-muted">
          Issue and consumption are separate transactions: consumption reduces the destination balance, never the main
          warehouse a second time.
        </p>

        <ol className="mt-3 space-y-2">
          {stockFlows.map((flow, index) =>
          <li
            key={flow.id}
            className="flex flex-col gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-200 lg:flex-row lg:items-center lg:gap-4">
            
              <p className="flex shrink-0 items-center gap-2 lg:w-52">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand text-[11px] font-bold text-white tabular-nums">
                  {index + 1}
                </span>
                <span className="text-[12.5px] font-semibold text-ink">{flow.title}</span>
              </p>
              <ol className="flex min-w-0 flex-wrap items-center gap-y-1.5">
                {flow.steps.map((step, stepIndex) =>
              <li key={step} className="flex items-center">
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-[11.5px] font-medium text-ink">{step}</span>
                    {stepIndex < flow.steps.length - 1 &&
                <ArrowRightIcon className="mx-1 h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
                }
                  </li>
              )}
              </ol>
            </li>
          )}
        </ol>
      </section>
    </div>);

}
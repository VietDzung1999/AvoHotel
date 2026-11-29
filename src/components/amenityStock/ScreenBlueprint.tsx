import React from 'react';
import { ChevronRightIcon, ArrowRightIcon } from 'lucide-react';
import { stockScreens, type StockScreen, type StockScreenKey } from '../../data/amenityStockNav';
import { ScreenIcon } from './ModuleNav';

type ScreenBlueprintProps = {
  screen: StockScreen;
  onNavigate: (key: StockScreenKey) => void;
};

/**
 * Structure-stage view of a screen: purpose, flow, what the user can do, the
 * data it carries, and where it connects. Detailed layout comes in the next stage.
 */
export function ScreenBlueprint({ screen, onNavigate }: ScreenBlueprintProps) {
  return (
    <div className="scroll-thin h-full overflow-y-auto px-2.5 py-3 sm:px-5 sm:py-4">
      <header className="border-b border-slate-200 pb-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">{screen.group}</p>
        <div className="mt-1 flex items-start gap-2.5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
            <ScreenIcon screen={screen.key} className="h-4 w-4 text-brand" />
          </span>
          <div className="min-w-0">
            <h1 className="text-lg font-bold tracking-tight text-ink xl:text-xl">{screen.label}</h1>
            <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-ink-muted">{screen.purpose}</p>
          </div>
        </div>
      </header>

      {screen.flow.length > 0 &&
      <section aria-label="Flow" className="border-b border-slate-200 py-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-faint">Flow</p>
          <ol className="flex flex-wrap items-center gap-y-1.5">
            {screen.flow.map((step, index) =>
          <li key={step} className="flex items-center">
                <span className="rounded-lg bg-brand-50 px-2.5 py-1.5 text-[12px] font-semibold text-brand-700">
                  {step}
                </span>
                {index < screen.flow.length - 1 &&
            <ChevronRightIcon className="mx-0.5 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
            }
              </li>
          )}
          </ol>
        </section>
      }

      <div className="grid gap-x-8 gap-y-5 py-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-5">
          <section aria-labelledby="capabilities-heading">
            <h2 id="capabilities-heading" className="mb-2 text-[13px] font-semibold text-ink">
              What the user can do
            </h2>
            <ul className="space-y-0">
              {screen.capabilities.map((capability) =>
              <li
                key={capability}
                className="border-b border-slate-100 py-2 text-[13px] leading-snug text-ink last:border-0">
                
                  {capability}
                </li>
              )}
            </ul>
          </section>

          <section aria-labelledby="fields-heading">
            <h2 id="fields-heading" className="mb-2 text-[13px] font-semibold text-ink">
              Key data on the screen
            </h2>
            <dl className="grid gap-x-6 sm:grid-cols-2">
              {screen.fields.map((field) =>
              <div key={field.label} className="border-b border-slate-100 py-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-faint">{field.label}</dt>
                  <dd className="mt-0.5 text-[12.5px] leading-snug text-ink">{field.detail}</dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        <div className="min-w-0 space-y-4">
          <section aria-labelledby="rules-heading" className="rounded-xl bg-white p-3 ring-1 ring-slate-200">
            <h2 id="rules-heading" className="text-[12px] font-semibold uppercase tracking-wide text-ink-muted">
              Business rules
            </h2>
            <ul className="mt-2 space-y-2">
              {screen.rules.map((rule) =>
              <li key={rule} className="flex gap-2 text-[12.5px] leading-snug text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {rule}
                </li>
              )}
            </ul>
          </section>

          <section aria-labelledby="related-heading">
            <h2 id="related-heading" className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-ink-muted">
              Connects to
            </h2>
            <ul className="space-y-1">
              {screen.related.map((link) =>
              <li key={link.key}>
                  <button
                  type="button"
                  onClick={() => onNavigate(link.key)}
                  className="group flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-brand-50">
                  
                    <ScreenIcon screen={link.key} className="h-4 w-4 shrink-0 text-ink-faint" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12.5px] font-semibold text-ink">
                        {stockScreens[link.key].label}
                      </span>
                      <span className="block truncate text-[11px] text-ink-muted">{link.note}</span>
                    </span>
                    <ArrowRightIcon
                    className="h-4 w-4 shrink-0 text-ink-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
                    aria-hidden="true" />
                  
                  </button>
                </li>
              )}
            </ul>
          </section>

          <p className="text-[11px] leading-relaxed text-ink-faint">
            Structure stage — the detailed layout of this screen is designed after the architecture is approved.
          </p>
        </div>
      </div>
    </div>);

}
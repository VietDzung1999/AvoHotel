import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SearchIcon,
  GlobeIcon,
  ChevronDownIcon,
  CheckCircle2Icon,
  SaveIcon,
  ZapIcon,
  SlidersHorizontalIcon } from
'lucide-react';
import { systemFeatureGroups, type SystemFeature, type SystemFeatureGroup } from '../data/systemFeatures';
import { ModuleIcon } from '../components/moduleIcons';
import { FeatureToggle } from '../components/systemAdmin/FeatureToggle';
import { FeatureRow } from '../components/systemAdmin/FeatureRow';
import { SaveConfirmDialog } from '../components/systemAdmin/SaveConfirmDialog';
import { notify } from '../components/notify';

type FeatureState = Record<string, boolean>;

const keyOf = (group: string, item: string) => `${group}::${item}`;

function buildInitialState(): FeatureState {
  const state: FeatureState = {};
  systemFeatureGroups.forEach((group) => {
    group.items.forEach((item) => {
      state[keyOf(group.title, item.label)] = item.enabled !== false;
    });
  });
  return state;
}

function groupBySection(items: SystemFeature[]) {
  const sections: {section: string | null;items: SystemFeature[];}[] = [];
  items.forEach((item) => {
    const section = item.section ?? null;
    const existing = sections.find((entry) => entry.section === section);
    if (existing) existing.items.push(item);else
    sections.push({ section, items: [item] });
  });
  return sections;
}

/** Module groups stack on the left; Settings owns the right column. */
function splitIntoColumns(groups: SystemFeatureGroup[]) {
  return [
  groups.filter((group) => group.unit !== 'category'),
  groups.filter((group) => group.unit === 'category')].
  filter((column) => column.length > 0);
}

export function SystemAdministrationPage() {
  const initialState = useMemo(buildInitialState, []);
  const [saved, setSaved] = useState<FeatureState>(initialState);
  const [features, setFeatures] = useState<FeatureState>(initialState);
  const [query, setQuery] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingSave, setPendingSave] = useState(false);

  const keys = Object.keys(features);
  const enabledCount = keys.filter((key) => features[key]).length;
  const allEnabled = enabledCount === keys.length;
  const changedKeys = keys.filter((key) => features[key] !== saved[key]);
  const dirty = changedKeys.length > 0;
  const labelOf = (key: string) => key.split('::')[1];

  const setAll = (value: boolean) => setFeatures(Object.fromEntries(keys.map((key) => [key, value])));

  const setMany = (targets: string[], value: boolean) =>
  setFeatures((prev) => {
    const next = { ...prev };
    targets.forEach((key) => {
      next[key] = value;
    });
    return next;
  });

  const term = query.trim().toLowerCase();
  const visibleGroups = systemFeatureGroups.
  map((group) => ({
    ...group,
    items: group.items.filter(
      (item) => item.label.toLowerCase().includes(term) || (item.section ?? '').toLowerCase().includes(term)
    )
  })).
  filter((group) => group.items.length > 0);

  const columns = useMemo(() => splitIntoColumns(visibleGroups), [visibleGroups]);

  const handleConfirmSave = () => {
    setPendingSave(true);
    window.setTimeout(() => {
      setSaved(features);
      setPendingSave(false);
      setConfirmOpen(false);
      notify.success({
        title: 'Configuration saved',
        description: `${enabledCount} of ${keys.length} features are enabled.`
      });
    }, 500);
  };

  const renderGroup = (group: SystemFeatureGroup) => {
    const groupKeys = group.items.map((item) => keyOf(group.title, item.label));
    const groupEnabled = groupKeys.filter((key) => features[key]).length;
    const allGroupOn = groupEnabled === groupKeys.length;
    const isCollapsed = (collapsedGroups[group.title] ?? false) && !term;
    const sections = groupBySection(group.items);
    const nested = sections.some((entry) => entry.section);

    return (
      <section key={group.title} className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
        <div className={`flex items-center gap-2 pr-3 ${group.headerTint}`}>
          <button
            type="button"
            onClick={() => setCollapsedGroups((prev) => ({ ...prev, [group.title]: !isCollapsed }))}
            aria-expanded={!isCollapsed}
            className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2.5 text-left">
            
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1 ${group.accent}`}>
              <ModuleIcon name={group.icon} className="h-4 w-4" strokeWidth={1.4} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-ink">{group.title}</span>
              <span className="block truncate text-[11px] tabular-nums text-ink-muted">
                {groupEnabled}/{groupKeys.length} {group.unit === 'category' ? 'categories' : 'modules'} enabled
              </span>
            </span>
            <ChevronDownIcon
              className={`ml-auto h-4 w-4 shrink-0 text-ink-muted transition-transform ${
              isCollapsed ? '-rotate-90' : ''}`
              }
              strokeWidth={1.5}
              aria-hidden="true" />
            
          </button>
          <span className="h-5 w-px shrink-0 bg-slate-200" aria-hidden="true" />
          <FeatureToggle
            label={`Enable all ${group.title} features`}
            checked={allGroupOn}
            onChange={(value) => setMany(groupKeys, value)} />
          
        </div>

        <AnimatePresence initial={false}>
          {!isCollapsed &&
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-slate-100">
            
              {nested ?
            <div className="space-y-2 p-3">
                  {sections.map(({ section, items }) => {
                const sectionKeys = items.map((item) => keyOf(group.title, item.label));
                const sectionEnabled = sectionKeys.filter((key) => features[key]).length;
                const sectionAllOn = sectionEnabled === sectionKeys.length;
                const sectionId = `${group.title}::${section}`;
                const sectionCollapsed = (collapsedSections[sectionId] ?? false) && !term;

                return (
                  <div key={sectionId} className="overflow-hidden rounded-lg ring-1 ring-slate-200">
                        <div className="flex items-center gap-2 bg-slate-50/80 pr-2">
                          <button
                        type="button"
                        onClick={() =>
                        setCollapsedSections((prev) => ({ ...prev, [sectionId]: !sectionCollapsed }))
                        }
                        aria-expanded={!sectionCollapsed}
                        className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 text-left">
                        
                            <ChevronDownIcon
                          className={`h-3.5 w-3.5 shrink-0 text-ink-faint transition-transform ${
                          sectionCollapsed ? '-rotate-90' : ''}`
                          }
                          strokeWidth={1.6}
                          aria-hidden="true" />
                        
                            <span className="truncate text-[13px] font-medium text-ink">{section}</span>
                            <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium tabular-nums text-ink-muted ring-1 ring-slate-200">
                              {sectionEnabled}/{sectionKeys.length} categories
                            </span>
                          </button>
                          <FeatureToggle
                        showLabel={false}
                        label={`Enable all ${section} settings`}
                        checked={sectionAllOn}
                        onChange={(value) => setMany(sectionKeys, value)} />
                      
                        </div>

                        <AnimatePresence initial={false}>
                          {!sectionCollapsed &&
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeInOut' }}
                        className="overflow-hidden border-t border-slate-200 bg-white">
                        
                              {items.map((item) => {
                          const key = keyOf(group.title, item.label);
                          return (
                            <FeatureRow
                              key={key}
                              compact
                              icon={item.icon}
                              label={item.label}
                              description={item.description}
                              checked={features[key]}
                              onChange={(value) => setFeatures((prev) => ({ ...prev, [key]: value }))} />);


                        })}
                            </motion.ul>
                      }
                        </AnimatePresence>
                      </div>);

              })}
                </div> :

            <ul>
                  {group.items.map((item) => {
                const key = keyOf(group.title, item.label);
                return (
                  <FeatureRow
                    key={key}
                    icon={item.icon}
                    label={item.label}
                    description={item.description}
                    checked={features[key]}
                    onChange={(value) => setFeatures((prev) => ({ ...prev, [key]: value }))} />);


              })}
                </ul>
            }
            </motion.div>
          }
        </AnimatePresence>
      </section>);

  };

  return (
    <main className="scroll-hairline h-full w-full overflow-y-auto bg-slate-50">
      <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-5 sm:px-6">
        <header>
          <h1 className="text-xl font-semibold tracking-tight text-ink">Feature Configuration</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Enable or disable system features to control their visibility and availability.
          </p>
        </header>

        {/* Step 1 — quick setup */}
        <section aria-labelledby="quick-setup" className="mt-5">
          <div className="flex items-center gap-2">
            <ZapIcon className="h-4 w-4 text-brand" strokeWidth={1.6} aria-hidden="true" />
            <h2 id="quick-setup" className="text-[13px] font-semibold uppercase tracking-wide text-ink-muted">
              Quick setup
            </h2>
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
          </div>

          <div className="mt-2.5 flex flex-col gap-4 rounded-xl bg-white px-4 py-3.5 ring-1 ring-slate-200 sm:flex-row sm:items-center">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand ring-1 ring-brand-100">
              <GlobeIcon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-ink">Enable All Features</p>
              <p className="text-xs text-ink-muted">
                Turns every licensed feature on or off at once. Fine-tune individual modules below.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:pl-4">
              <FeatureToggle size="md" label="Enable all features" checked={allEnabled} onChange={setAll} />
              <span
                className={`inline-flex w-[9.5rem] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                allEnabled ? 'bg-brand-50 text-brand' : 'bg-amber-50 text-amber-700'}`
                }>
                
                <CheckCircle2Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span className="tabular-nums">
                  {enabledCount}/{keys.length} enabled
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* Step 2 — manual configuration */}
        <section aria-labelledby="manual-setup" className="mt-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontalIcon className="h-4 w-4 text-brand" strokeWidth={1.6} aria-hidden="true" />
            <h2 id="manual-setup" className="text-[13px] font-semibold uppercase tracking-wide text-ink-muted">
              Manual configuration
            </h2>
            <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
            <div className="relative w-44 shrink-0 sm:w-56">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search feature..."
                aria-label="Search feature"
                className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-sm text-ink placeholder:text-ink-faint focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100" />
              
              <SearchIcon
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                strokeWidth={1.5}
                aria-hidden="true" />
              
            </div>
          </div>

          {visibleGroups.length === 0 ?
          <div className="mt-3 rounded-xl bg-white px-4 py-10 text-center ring-1 ring-slate-200">
              <p className="text-sm font-medium text-ink">No features match “{query}”</p>
              <p className="mt-1 text-xs text-ink-muted">Try a different feature name.</p>
            </div> :

          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {columns.map((column, index) =>
            <div key={index} className="space-y-3">
                  {column.map(renderGroup)}
                </div>
            )}
            </div>
          }
        </section>
      </div>

      <div className="sticky bottom-0 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-2 text-sm text-ink-muted">
            {dirty ?
            <>
                <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
                {changedKeys.length} unsaved change{changedKeys.length > 1 ? 's' : ''}
                <button
                type="button"
                onClick={() => setFeatures(saved)}
                className="font-medium text-brand underline-offset-2 hover:underline">
                
                  Reset Changes
                </button>
              </> :

            <>
                <CheckCircle2Icon className="h-4 w-4 text-brand" strokeWidth={1.6} aria-hidden="true" />
                All changes saved
              </>
            }
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFeatures(saved)}
              disabled={!dirty}
              className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-medium text-ink transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
              
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              disabled={!dirty}
              className="flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50">
              
              <SaveIcon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <SaveConfirmDialog
        open={confirmOpen}
        saving={pendingSave}
        enabledCount={enabledCount}
        totalCount={keys.length}
        turningOn={changedKeys.filter((key) => features[key]).map(labelOf)}
        turningOff={changedKeys.filter((key) => !features[key]).map(labelOf)}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirmSave} />
      
    </main>);

}
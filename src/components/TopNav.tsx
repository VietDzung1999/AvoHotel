import { useEffect, useMemo, useState } from 'react';
import { SearchIcon, BellIcon, PowerIcon, LayoutGridIcon, ChevronDownIcon, MoonIcon, SunIcon } from 'lucide-react';
import { ModulesMenu } from './ModulesMenu';
import { NotificationsMenu } from './NotificationsMenu';
import { useInspections } from '../contexts/InspectionContext';
import { ModuleIcon } from './moduleIcons';
import { moduleGroups, type ModuleItem } from '../data/modules';

export type AppView =
'travel-agents' |
'allotment-contracts' |
'system-administration' |
'cashier-center' |
'house-keeping' |
'reservation' |
'hk-posting' |
'amenity-stock' |
'worksheet-online' |
'room-map' |
'hotel-status' |
'guest-profile' |
'night-audit';

export const allModules: ModuleItem[] = moduleGroups.flatMap((group) => group.items);

const PINNED_STORAGE_KEY = 'avo-pinned-tabs';
const DEFAULT_PINNED = ['Room Map', 'Hotel Status', 'Reservation'];

type TopNavProps = {
  time: string;
  view: AppView;
  onNavigate: (view: AppView) => void;
  onLogout?: () => void;
};

export function TopNav({ time, view, onNavigate, onLogout }: TopNavProps) {
  const [modulesOpen, setModulesOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [pinned, setPinned] = useState<string[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_PINNED;
    try {
      const saved = window.localStorage.getItem(PINNED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_PINNED;
    } catch {
      return DEFAULT_PINNED;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinned));
  }, [pinned]);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
  typeof window !== 'undefined' && window.localStorage.getItem('avo-theme') === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('avo-theme', theme);
  }, [theme]);
  const { foNotices, hkNotices, focusOnRoom } = useInspections();
  const unreadCount = foNotices.length + hkNotices.length;

  const pinnedModules = useMemo(
    () => pinned.map((label) => allModules.find((item) => item.label === label)).filter(Boolean) as ModuleItem[],
    [pinned]
  );

  const togglePin = (label: string) =>
  setPinned((prev) => prev.includes(label) ? prev.filter((entry) => entry !== label) : [...prev, label]);

  const renderNavButton = (item: ModuleItem, compact: boolean) => {
    const active = item.view === view;
    return (
      <button
        key={item.label}
        type="button"
        onClick={() => item.view && onNavigate(item.view)}
        aria-current={active ? 'page' : undefined}
        className={
        compact ?
        `flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
        active ? 'bg-brand-50 text-brand' : 'text-ink-muted hover:text-ink'}` :

        `flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
        active ? 'bg-brand-50 text-brand' : 'text-ink hover:bg-brand-50 hover:text-brand'}`

        }>
        
        <ModuleIcon
          name={item.icon}
          className={`h-4 w-4 ${active ? 'text-brand' : 'text-ink-muted'}`}
          strokeWidth={1.6} />
        
        <span className="whitespace-nowrap">{item.shortLabel ?? item.label}</span>
      </button>);

  };

  return (
    <header className="relative z-30 w-full shrink-0 border-b border-slate-200 bg-white">
      <div className="flex h-16 items-center gap-2 px-3 sm:gap-4 sm:px-6">
        <a href="#" className="flex shrink-0 items-center gap-2" aria-label="AVO home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 ring-1 ring-brand-100">
            <span className="text-[13px] font-bold text-brand">AVO</span>
          </span>
          <span className="hidden text-lg font-bold tracking-tight text-ink sm:inline">AVO</span>
        </a>

        <div className="relative hidden min-w-0 flex-1 max-w-[13rem] 2xl:block">
          <SearchIcon
            className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
            aria-hidden="true" />
          
          <input
            type="search"
            placeholder="Search on AVO"
            aria-label="Search on AVO"
            className="h-9 w-full border-0 bg-transparent pl-7 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-0" />
          
        </div>

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">
          {pinnedModules.map((item) => renderNavButton(item, false))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Notifications"
            aria-haspopup="dialog"
            aria-expanded={notificationsOpen}
            onClick={() => setNotificationsOpen((value) => !value)}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            notificationsOpen ? 'bg-brand-50 text-brand' : 'bg-slate-100 text-ink hover:bg-brand-50 hover:text-brand'}`
            }>
            
            <BellIcon className="h-5 w-5" aria-hidden="true" />
            {unreadCount > 0 &&
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
                {unreadCount}
              </span>
            }
          </button>
          <button
            type="button"
            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-ink transition-colors hover:bg-brand-50 hover:text-brand">
            
            {theme === 'dark' ?
            <SunIcon className="h-5 w-5" aria-hidden="true" /> :

            <MoonIcon className="h-5 w-5" aria-hidden="true" />
            }
          </button>
          <button
            type="button"
            aria-label="Log out"
            onClick={onLogout}
            title="Đăng xuất"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-rose-500 transition-colors hover:bg-rose-50 sm:flex">
            
            <PowerIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="All modules"
            aria-haspopup="dialog"
            aria-expanded={modulesOpen}
            onClick={() => setModulesOpen(true)}
            title="All modules"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
            modulesOpen ? 'bg-brand-50 text-brand' : 'bg-slate-100 text-ink hover:bg-brand-50 hover:text-brand'}`
            }>
            
            <LayoutGridIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="flex shrink-0 items-center gap-1 rounded-full pl-1 pr-1 text-ink transition-colors hover:bg-slate-100 sm:pr-2"
            aria-label="Account menu">
            
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
              AIV
            </span>
            <ChevronDownIcon className="hidden h-4 w-4 text-ink-muted sm:block" aria-hidden="true" />
          </button>
          <span className="ml-1 hidden text-sm font-semibold tabular-nums text-ink sm:block">{time}</span>
        </div>
      </div>

      {pinnedModules.length > 0 && (
        <nav
          aria-label="Sections"
          className="scroll-hairline flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-1.5 xl:hidden">
          {pinnedModules.map((item) => renderNavButton(item, true))}
        </nav>
      )}

      <NotificationsMenu
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        onOpenRoom={(room) => {
          focusOnRoom(room);
          onNavigate('cashier-center');
          setNotificationsOpen(false);
        }} />
      

      <ModulesMenu
        open={modulesOpen}
        activeView={view}
        pinned={pinned}
        onTogglePin={togglePin}
        onClose={() => setModulesOpen(false)}
        onNavigate={onNavigate} />
      
    </header>);

}
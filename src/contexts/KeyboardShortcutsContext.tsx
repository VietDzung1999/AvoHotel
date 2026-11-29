import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { AppView } from '../components/TopNav';

interface KeyboardShortcutsContextType {
  isHelpOpen: boolean;
  setIsHelpOpen: (open: boolean) => void;
  singleCharEnabled: boolean;
  setSingleCharEnabled: (enabled: boolean) => void;
  activePage: string;
  setActivePage: (page: string) => void;
  // Handler callbacks registered by pages/components
  registerPageShortcuts: (pageName: string, handlers: PageShortcutHandlers) => () => void;
}

export interface PageShortcutHandlers {
  onNewBooking?: () => void;
  onToggleRoomStatusPanel?: () => void;
  onOpenAdvancedFilter?: () => void;
}

const KeyboardShortcutsContext = createContext<KeyboardShortcutsContextType | null>(null);

export function useKeyboardShortcuts() {
  const ctx = useContext(KeyboardShortcutsContext);
  if (!ctx) {
    throw new Error('useKeyboardShortcuts must be used within a KeyboardShortcutsProvider');
  }
  return ctx;
}

interface ProviderProps {
  children: React.ReactNode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onNewReservation: () => void;
  onOpenGlobalSearch?: () => void;
}

export function KeyboardShortcutsProvider({
  children,
  currentView,
  onNavigate,
  onNewReservation,
  onOpenGlobalSearch
}: ProviderProps) {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [singleCharEnabled, setSingleCharEnabled] = useState(true);
  const [activePage, setActivePage] = useState<string>(currentView);
  const [pageHandlers, setPageHandlers] = useState<Record<string, PageShortcutHandlers>>({});

  useEffect(() => {
    setActivePage(currentView);
  }, [currentView]);

  const registerPageShortcuts = useCallback((pageName: string, handlers: PageShortcutHandlers) => {
    setPageHandlers((prev) => ({ ...prev, [pageName]: handlers }));
    return () => {
      setPageHandlers((prev) => {
        const next = { ...prev };
        delete next[pageName];
        return next;
      });
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input, textarea or contenteditable element
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      // Combination shortcuts (Ctrl or Cmd)
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      const code = e.code;

      // 1. Open Keyboard Shortcuts Guide: Ctrl+Shift+/ or Cmd+Shift+/ or ?
      if ((isCtrlOrCmd && e.shiftKey && (key === '?' || key === '/')) || (!isInput && key === '?' && e.shiftKey)) {
        e.preventDefault();
        setIsHelpOpen((prev) => !prev);
        return;
      }

      // Close modal on Escape
      if (e.key === 'Escape' && isHelpOpen) {
        e.preventDefault();
        setIsHelpOpen(false);
        return;
      }

      // If typing in input, ignore remaining shortcuts except if input has special handling
      if (isInput) return;

      // 2. Global navigation shortcuts: CTRL+1..9 / CMD+1..9 / NUMPAD1..9
      if (isCtrlOrCmd) {
        if (key === '1' || code === 'Numpad1') {
          e.preventDefault();
          onNavigate('hotel-status');
          return;
        }
        if (key === '2' || code === 'Numpad2') {
          e.preventDefault();
          onNewReservation();
          return;
        }
        if (key === '3' || code === 'Numpad3') {
          e.preventDefault();
          if (onOpenGlobalSearch) onOpenGlobalSearch();
          return;
        }
        if (key === '4' || code === 'Numpad4') {
          e.preventDefault();
          onNavigate('house-keeping');
          return;
        }
        if (key === '5' || code === 'Numpad5') {
          e.preventDefault();
          onNavigate('cashier-center');
          return;
        }
        if (key === '6' || code === 'Numpad6') {
          e.preventDefault();
          // Report / System admin or status
          onNavigate('hotel-status');
          return;
        }
        if (key === '7' || code === 'Numpad7') {
          e.preventDefault();
          onNavigate('room-map');
          return;
        }
        if (key === '8' || code === 'Numpad8') {
          e.preventDefault();
          onNavigate('worksheet-online');
          return;
        }
        if (key === '9' || code === 'Numpad9') {
          e.preventDefault();
          onNavigate('system-administration');
          return;
        }
      }

      // 3. Open global search with "/"
      if (key === '/' && !isCtrlOrCmd) {
        e.preventDefault();
        if (onOpenGlobalSearch) onOpenGlobalSearch();
        return;
      }

      // 4. Single-character shortcuts (when enabled)
      if (singleCharEnabled && !isCtrlOrCmd && !e.altKey) {
        const handlers = pageHandlers[currentView] || {};

        if (key === 'n') {
          e.preventDefault();
          if (handlers.onNewBooking) {
            handlers.onNewBooking();
          } else {
            onNewReservation();
          }
          return;
        }

        if (key === 'c') {
          e.preventDefault();
          if (handlers.onToggleRoomStatusPanel) {
            handlers.onToggleRoomStatusPanel();
          }
          return;
        }

        if (key === 'f') {
          e.preventDefault();
          if (handlers.onOpenAdvancedFilter) {
            handlers.onOpenAdvancedFilter();
          }
          return;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isHelpOpen,
    singleCharEnabled,
    currentView,
    pageHandlers,
    onNavigate,
    onNewReservation,
    onOpenGlobalSearch
  ]);

  return (
    <KeyboardShortcutsContext.Provider
      value={{
        isHelpOpen,
        setIsHelpOpen,
        singleCharEnabled,
        setSingleCharEnabled,
        activePage,
        setActivePage,
        registerPageShortcuts
      }}
    >
      {children}
    </KeyboardShortcutsContext.Provider>
  );
}

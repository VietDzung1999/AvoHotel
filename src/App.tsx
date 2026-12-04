import { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { TopNav, type AppView } from './components/TopNav';
import { StatusBar } from './components/StatusBar';
import { LoginPage } from './components/login/LoginPage';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { KeyboardShortcutsProvider } from './contexts/KeyboardShortcutsContext';
import { TravelAgentPage } from './pages/TravelAgentPage';
import { AllotmentContractsPage } from './pages/AllotmentContractsPage';
import { SystemAdministrationPage } from './pages/SystemAdministrationPage';
import { CashierCenterPage } from './pages/CashierCenterPage';
import { HouseKeepingPage } from './pages/HouseKeepingPage';
import { ReservationPage } from './pages/ReservationPage';
import { HKPostingPage } from './pages/HKPostingPage';
import { AmenityStockPage } from './pages/AmenityStockPage';
import { WorksheetOnlinePage } from './pages/WorksheetOnlinePage';
import { RoomMapPage } from './pages/RoomMapPage';
import { HotelStatusPage } from './pages/HotelStatusPage';
import { GuestProfilePage } from './pages/GuestProfilePage';
import { NightAuditPage } from './pages/NightAuditPage';
import { ConfirmProvider } from './components/ConfirmDialog';
import { InspectionProvider } from './contexts/InspectionContext';

function formatTime(date: Date) {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function App() {
  const [time, setTime] = useState(() => formatTime(new Date()));
  const [view, setView] = useState<AppView>('room-map');
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem('avo-auth-user');
  });

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime(new Date())), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLoginSuccess = (user: string) => {
    localStorage.setItem('avo-auth-user', user);
    setCurrentUser(user);
    setView('room-map'); // Mặc định vào RoomMap đầu tiên sau khi đăng nhập
  };

  const handleLogout = () => {
    localStorage.removeItem('avo-auth-user');
    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <>
        <LoginPage onLoginSuccess={handleLoginSuccess} />
        <Toaster position="top-right" offset={24} gap={10} />
      </>
    );
  }

  return (
    <ConfirmProvider>
    <InspectionProvider>
      <KeyboardShortcutsProvider
        currentView={view}
        onNavigate={setView}
        onNewReservation={() => setView('reservation')}
      >
        <div className="flex h-full w-full flex-col overflow-hidden bg-slate-100">
          <TopNav time={time} view={view} onNavigate={setView} onLogout={handleLogout} />
          <div className="min-h-0 flex-1">
            {view === 'travel-agents' && <TravelAgentPage />}
            {view === 'allotment-contracts' && <AllotmentContractsPage />}
            {view === 'system-administration' && <SystemAdministrationPage />}
            {view === 'cashier-center' && <CashierCenterPage />}
            {view === 'house-keeping' && <HouseKeepingPage />}
            {view === 'reservation' && <ReservationPage />}
            {view === 'hk-posting' && <HKPostingPage />}
            {view === 'amenity-stock' && <AmenityStockPage />}
            {view === 'worksheet-online' && <WorksheetOnlinePage />}
            {view === 'hotel-status' && <HotelStatusPage />}
            {view === 'guest-profile' && <GuestProfilePage onNewReservation={() => setView('reservation')} />}
            {view === 'night-audit' && <NightAuditPage onFinish={() => setView('room-map')} />}
          {view === 'room-map' && <RoomMapPage onNewReservation={() => setView('reservation')} onNavigate={setView} />}
          </div>
          <StatusBar hotelDate="Mar 07, 2016" today="Jul 30, 2026" user={currentUser.toUpperCase()} />
          <KeyboardShortcutsModal />
          <Toaster position="top-right" offset={72} gap={10} />
        </div>
      </KeyboardShortcutsProvider>
    </InspectionProvider>
    </ConfirmProvider>
  );
}

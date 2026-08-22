import React, { useState } from 'react';
import { HRMSProvider, useHRMS } from './context/HRMSContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { NotificationDrawer } from './components/notifications/NotificationDrawer';

// Module Components
import { AuthModule } from './modules/auth/AuthModule';
import { DashboardModule } from './modules/dashboard/DashboardModule';
import { ProfileModule } from './modules/profile/ProfileModule';
import { AttendanceModule } from './modules/attendance/AttendanceModule';
import { LeaveModule } from './modules/leave/LeaveModule';
import { PayrollModule } from './modules/payroll/PayrollModule';
import { AnalyticsModule } from './modules/analytics/AnalyticsModule';

const MainContent = () => {
  const { activeModule, currentUser } = useHRMS();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // If no user is logged in, present Welcome / Auth page first
  if (!currentUser || activeModule === 'auth') {
    return (
      <div className="auth-fullscreen-container">
        <AuthModule />
      </div>
    );
  }

  // Render selected module component inside main layout
  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardModule />;
      case 'profile':
        return <ProfileModule />;
      case 'attendance':
        return <AttendanceModule />;
      case 'leave':
        return <LeaveModule />;
      case 'payroll':
        return <PayrollModule />;
      case 'analytics':
        return <AnalyticsModule />;
      default:
        return <DashboardModule />;
    }
  };

  return (
    <div className="app-shell">
      <Header onOpenNotifications={() => setIsNotifOpen(true)} />

      <div className="main-layout">
        <Sidebar />

        <main className="content-area">
          {renderModule()}
        </main>
      </div>

      <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />

      <style>{`
        .auth-fullscreen-container {
          min-height: 100vh;
          padding: 2rem;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <HRMSProvider>
      <MainContent />
    </HRMSProvider>
  );
}

export default App;

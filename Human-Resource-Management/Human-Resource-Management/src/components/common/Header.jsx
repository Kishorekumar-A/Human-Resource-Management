import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { 
  Bell, User, LogOut
} from 'lucide-react';

export const Header = ({ onOpenNotifications }) => {
  const { 
    currentUser, 
    logout, 
    setActiveModule, 
    notifications 
  } = useHRMS();

  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications ? notifications.filter(n => !n.read).length : 0;

  if (!currentUser) return null;

  return (
    <header className="site-header">
      <div className="header-brand">
        <div className="brand-logo">
          <div className="logo-icon">D</div>
          <div className="brand-text">
            <span className="brand-title">Dayflow HRMS</span>
            <span className="brand-tagline">Workday Aligned</span>
          </div>
        </div>
      </div>

      {/* User Actions */}
      <div className="header-actions">
        {/* User Role Badge */}
        <span className={`role-badge ${currentUser.role === 'HR' ? 'hr' : 'emp'}`}>
          {currentUser.role === 'HR' ? 'Admin / HR Officer' : 'Employee'}
        </span>

        {/* Notifications Bell */}
        <button className="notif-btn" onClick={onOpenNotifications} title="Notifications">
          <Bell size={20} />
          {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
        </button>

        {/* Profile Menu Dropdown */}
        <div className="profile-menu-container">
          <button className="profile-trigger" onClick={() => setShowProfileMenu(!showProfileMenu)}>
            <img src={currentUser.avatar} alt={currentUser.name} className="avatar avatar-sm" />
            <div className="profile-info">
              <span className="user-name">{currentUser.name}</span>
              <span className="user-role">{currentUser.jobTitle}</span>
            </div>
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="dropdown-header">
                <strong>{currentUser.name}</strong>
                <p>{currentUser.email}</p>
                <span className="badge badge-purple">{currentUser.role}</span>
              </div>
              <div className="dropdown-divider"></div>
              <button onClick={() => { setActiveModule('profile'); setShowProfileMenu(false); }}>
                <User size={16} /> My Profile
              </button>
              <button onClick={logout} className="danger">
                <LogOut size={16} /> Log Out
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .site-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #ffffff;
          border-bottom: 1px solid var(--border-color);
          padding: 0.85rem 2rem;
          gap: 1rem;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow-sm);
        }

        .header-brand {
          display: flex;
          align-items: center;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .logo-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: white;
          font-weight: 800;
          font-size: 1.3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
        }

        .brand-title {
          font-weight: 800;
          font-size: 1.15rem;
          color: var(--text-primary);
          display: block;
          line-height: 1.1;
        }

        .brand-tagline {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .role-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 700;
        }

        .role-badge.hr {
          background: #fef3c7;
          color: #92400e;
        }

        .role-badge.emp {
          background: #e0e7ff;
          color: #3730a3;
        }

        .notif-btn {
          position: relative;
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          padding: 0.4rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .notif-btn:hover {
          background: var(--bg-surface-hover);
          color: var(--text-primary);
        }

        .notif-badge {
          position: absolute;
          top: 0;
          right: 0;
          background: var(--danger);
          color: white;
          font-size: 0.65rem;
          font-weight: 800;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid white;
        }

        .profile-menu-container {
          position: relative;
        }

        .profile-trigger {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
        }

        .profile-trigger:hover {
          background: var(--bg-surface-hover);
        }

        .profile-info {
          text-align: left;
        }

        .user-name {
          display: block;
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-primary);
          line-height: 1.1;
        }

        .user-role {
          display: block;
          font-size: 0.725rem;
          color: var(--text-muted);
        }

        .profile-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 8px);
          width: 220px;
          background: white;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-lg);
          padding: 0.75rem 0;
          z-index: 200;
        }

        .dropdown-header {
          padding: 0.5rem 1rem;
        }

        .dropdown-header p {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 0.4rem;
        }

        .dropdown-divider {
          height: 1px;
          background: var(--border-color);
          margin: 0.5rem 0;
        }

        .profile-dropdown button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.6rem 1rem;
          border: none;
          background: transparent;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          cursor: pointer;
          text-align: left;
        }

        .profile-dropdown button:hover {
          background: var(--bg-surface-hover);
        }

        .profile-dropdown button.danger {
          color: var(--danger);
        }
      `}</style>
    </header>
  );
};

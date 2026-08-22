import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { X, CheckCheck, Bell, Calendar, Clock, DollarSign, User } from 'lucide-react';

export const NotificationDrawer = ({ isOpen, onClose }) => {
  const { notifications, markNotificationsRead } = useHRMS();

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'leave': return Calendar;
      case 'attendance': return Clock;
      case 'payroll': return DollarSign;
      case 'profile': return User;
      default: return Bell;
    }
  };

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-container" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-wrap">
            <Bell size={18} />
            <h3>Notifications & Alerts</h3>
          </div>
          <div className="drawer-actions">
            <button className="btn btn-sm btn-secondary" onClick={markNotificationsRead}>
              <CheckCheck size={14} /> Mark all read
            </button>
            <button className="drawer-close-btn" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          {notifications && notifications.length > 0 ? (
            notifications.map(notif => {
              const Icon = getIcon(notif.type);
              return (
                <div key={notif.id} className={`notif-item ${!notif.read ? 'unread' : ''}`}>
                  <div className="notif-icon">
                    <Icon size={16} />
                  </div>
                  <div className="notif-content">
                    <strong className="notif-title">{notif.title}</strong>
                    <p className="notif-msg">{notif.message}</p>
                    <span className="notif-time">{notif.time}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty-state">
              <Bell size={32} color="#cbd5e1" />
              <p>No notifications yet</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .drawer-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(15, 23, 42, 0.4);
          z-index: 999;
          display: flex;
          justify-content: flex-end;
        }

        .drawer-container {
          width: 380px;
          height: 100%;
          background: #ffffff;
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          animation: slideIn 0.2s ease-out;
        }

        .drawer-header {
          padding: 1.25rem;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .drawer-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .drawer-title-wrap h3 {
          font-size: 1rem;
          font-weight: 700;
        }

        .drawer-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .drawer-close-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
        }

        .drawer-body {
          padding: 1rem;
          overflow-y: auto;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .notif-item {
          display: flex;
          gap: 0.75rem;
          padding: 0.85rem;
          border-radius: var(--radius-sm);
          background: #f8fafc;
          border: 1px solid var(--border-color);
          transition: background 0.15s;
        }

        .notif-item.unread {
          background: #eef2ff;
          border-color: #c7d2fe;
        }

        .notif-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: white;
          color: var(--primary-600);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .notif-content {
          flex: 1;
        }

        .notif-title {
          display: block;
          font-size: 0.825rem;
          color: var(--text-primary);
        }

        .notif-msg {
          font-size: 0.775rem;
          color: var(--text-secondary);
          margin-top: 0.15rem;
        }

        .notif-time {
          display: block;
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-top: 0.4rem;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--text-muted);
        }

        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

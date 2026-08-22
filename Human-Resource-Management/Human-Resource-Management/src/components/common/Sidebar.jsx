import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { 
  LayoutDashboard, Users, Clock, Calendar, 
  DollarSign, BarChart3, ChevronRight, LogOut
} from 'lucide-react';

export const Sidebar = () => {
  const { activeModule, setActiveModule, currentUser, logout } = useHRMS();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, desc: 'Overview & metrics' },
    { id: 'profile', label: 'Employee Profile', icon: Users, desc: 'Personal & Job records' },
    { id: 'attendance', label: 'Attendance', icon: Clock, desc: 'Check-in & Time logs' },
    { id: 'leave', label: 'Leave & Time-Off', icon: Calendar, desc: 'Apply & Approvals' },
    { id: 'payroll', label: 'Payroll & Salary', icon: DollarSign, desc: 'Salary slips & structure' },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3, desc: 'Stats & Future tools' },
  ];

  return (
    <aside className="app-sidebar">
      <div className="sidebar-section-title">HRMS MODULES</div>

      <nav className="sidebar-nav">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveModule(item.id)}
            >
              <div className="nav-item-icon">
                <Icon size={18} />
              </div>
              <div className="nav-item-text">
                <span className="item-title">{item.label}</span>
                <span className="item-desc">{item.desc}</span>
              </div>
              <ChevronRight size={14} className="nav-arrow" />
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="role-card">
          <div className="role-card-badge">Current Session</div>
          <strong>{currentUser?.role === 'HR' ? 'Admin / HR Officer' : 'Employee Access'}</strong>
          <p>{currentUser?.name}</p>
        </div>

        <button className="sidebar-logout-btn" onClick={logout}>
          <LogOut size={15} /> Log Out
        </button>
      </div>

      <style>{`
        .app-sidebar {
          width: 260px;
          background: #ffffff;
          border-right: 1px solid var(--border-color);
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .sidebar-section-title {
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--text-muted);
          letter-spacing: 0.08em;
          padding: 0 0.75rem 0.75rem 0.75rem;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.7rem 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          background: transparent;
          cursor: pointer;
          text-align: left;
          width: 100%;
          transition: all 0.15s ease;
        }

        .nav-item:hover {
          background: var(--bg-surface-hover);
        }

        .nav-item.active {
          background: var(--primary-50);
          border-color: var(--primary-100);
        }

        .nav-item.active .nav-item-icon {
          color: var(--primary-600);
          background: white;
          box-shadow: 0 2px 4px rgba(79, 70, 229, 0.15);
        }

        .nav-item.active .item-title {
          color: var(--primary-700);
          font-weight: 700;
        }

        .nav-item-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          flex-shrink: 0;
        }

        .nav-item-text {
          flex: 1;
          overflow: hidden;
        }

        .item-title {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .item-desc {
          display: block;
          font-size: 0.7rem;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .nav-arrow {
          color: var(--text-muted);
          opacity: 0;
          transition: opacity 0.15s;
        }

        .nav-item:hover .nav-arrow,
        .nav-item.active .nav-arrow {
          opacity: 1;
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .role-card {
          background: linear-gradient(135deg, #f8fafc 0%, #edf2f7 100%);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 0.85rem;
        }

        .role-card-badge {
          font-size: 0.65rem;
          font-weight: 800;
          color: var(--primary-600);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.2rem;
        }

        .role-card strong {
          display: block;
          font-size: 0.8rem;
          color: var(--text-primary);
        }

        .role-card p {
          font-size: 0.725rem;
          color: var(--text-muted);
          margin-top: 0.2rem;
        }

        .sidebar-logout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.55rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: white;
          color: var(--danger);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .sidebar-logout-btn:hover {
          background: var(--danger-bg);
          border-color: var(--danger-border);
        }
      `}</style>
    </aside>
  );
};

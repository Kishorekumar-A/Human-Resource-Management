import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { MetricCard } from '../../components/common/MetricCard';
import { 
  Clock, Calendar, CheckCircle, LogOut, Award, Zap 
} from 'lucide-react';

export const EmployeeDashboard = () => {
  const { currentUser, attendance, leaves, checkIn, checkOut } = useHRMS();

  const today = new Date().toISOString().split('T')[0];
  const todayRecord = attendance.find(a => a.employeeId === currentUser?.id && a.date === today);
  const isCheckedIn = todayRecord && (todayRecord.status === 'Present' || todayRecord.workHours === 'In Progress');

  const myLeaves = leaves.filter(l => l.employeeId === currentUser?.id);
  const pendingLeaves = myLeaves.filter(l => l.status === 'Pending').length;
  const approvedLeaves = myLeaves.filter(l => l.status === 'Approved').length;

  return (
    <div className="dashboard-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {currentUser?.name}!</h1>
          <p className="page-subtitle">Here is your daily work summary and attendance status.</p>
        </div>

        <div className="header-status-pill">
          <span className="pulse-dot"></span>
          <span>Status: <strong>{isCheckedIn ? 'Checked In' : 'Not Checked In'}</strong></span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid-3">
        <MetricCard 
          title="Today's Punch Status"
          value={isCheckedIn ? (todayRecord.checkIn || 'Checked In') : 'Not Checked In'}
          subtitle={isCheckedIn ? `In progress since ${todayRecord.checkIn}` : 'Click punch button below to log time'}
          icon={Clock}
          trend={isCheckedIn ? 'Active' : 'Pending'}
          trendColor={isCheckedIn ? 'success' : 'warning'}
        />

        <MetricCard 
          title="Available Paid Leave"
          value="14 Days"
          subtitle={`${approvedLeaves} leave days used this year`}
          icon={Calendar}
          trend="Balanced"
          trendColor="info"
        />

        <MetricCard 
          title="Leave Applications"
          value={`${pendingLeaves} Pending`}
          subtitle={`${myLeaves.length} total applications submitted`}
          icon={Award}
          trend={pendingLeaves > 0 ? 'Under Review' : 'Up to Date'}
          trendColor={pendingLeaves > 0 ? 'warning' : 'success'}
        />
      </div>

      {/* Main Punch & Activity Section */}
      <div className="dashboard-split margin-top">
        <div className="card punch-widget-card">
          <div className="widget-header">
            <Zap size={20} color="#4f46e5" />
            <h3>Quick Time Punch Clock</h3>
          </div>

          <div className="punch-display">
            <div className="time-large">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="date-sub">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>

            <div className="punch-actions">
              {!isCheckedIn ? (
                <button className="btn btn-success btn-lg full-btn" onClick={() => checkIn(currentUser.id)}>
                  <CheckCircle size={20} /> Punch In Now
                </button>
              ) : (
                <button className="btn btn-danger btn-lg full-btn" onClick={() => checkOut(currentUser.id)}>
                  <LogOut size={20} /> Punch Out (End Shift)
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="card activity-card">
          <div className="widget-header">
            <h3>Recent Activity & Alerts</h3>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="act-bullet success"></div>
              <div className="act-content">
                <strong>Shift Attendance Recorded</strong>
                <p>Checked in at {todayRecord ? todayRecord.checkIn : '09:00 AM'} for today's work hours.</p>
                <span className="act-time">Today</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="act-bullet info"></div>
              <div className="act-content">
                <strong>Salary Slip Released</strong>
                <p>August 2026 payroll slip is available for viewing & download.</p>
                <span className="act-time">Yesterday</span>
              </div>
            </div>

            {myLeaves.slice(0, 2).map(l => (
              <div key={l.id} className="activity-item">
                <div className={`act-bullet ${l.status === 'Approved' ? 'success' : l.status === 'Rejected' ? 'danger' : 'warning'}`}></div>
                <div className="act-content">
                  <strong>Leave Application ({l.leaveType})</strong>
                  <p>Status updated to <span className={`badge badge-${l.status === 'Approved' ? 'success' : l.status === 'Rejected' ? 'danger' : 'warning'}`}>{l.status}</span></p>
                  <span className="act-time">{l.appliedDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .header-status-pill {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: white;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          font-size: 0.85rem;
        }

        .margin-top { margin-top: 1.5rem; }

        .dashboard-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .widget-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .widget-header h3 {
          font-size: 1.1rem;
          font-weight: 700;
        }

        .punch-display {
          text-align: center;
          padding: 1.5rem 1rem;
          background: #f8fafc;
          border-radius: var(--radius-sm);
        }

        .time-large {
          font-size: 2.75rem;
          font-weight: 800;
          color: var(--primary-700);
          letter-spacing: -0.03em;
        }

        .date-sub {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .full-btn {
          width: 100%;
          border-radius: var(--radius-md);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          display: flex;
          gap: 0.85rem;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid var(--border-color);
        }

        .activity-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .act-bullet {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          margin-top: 6px;
          flex-shrink: 0;
        }

        .act-bullet.success { background: var(--success); }
        .act-bullet.warning { background: var(--warning); }
        .act-bullet.danger { background: var(--danger); }
        .act-bullet.info { background: var(--info); }

        .act-content strong { display: block; font-size: 0.85rem; }
        .act-content p { font-size: 0.775rem; color: var(--text-secondary); }
        .act-time { font-size: 0.7rem; color: var(--text-muted); display: block; margin-top: 0.2rem; }

        @media (max-width: 850px) {
          .dashboard-split { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

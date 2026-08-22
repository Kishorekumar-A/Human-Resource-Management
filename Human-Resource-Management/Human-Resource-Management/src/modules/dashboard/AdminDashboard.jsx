import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { MetricCard } from '../../components/common/MetricCard';
import { 
  Users, Clock, Calendar, DollarSign, CheckCircle2, 
  XCircle, ArrowRight, UserCheck, AlertTriangle 
} from 'lucide-react';

export const AdminDashboard = () => {
  const { employees, attendance, leaves, approveLeave, rejectLeave, setActiveModule } = useHRMS();

  const totalEmployees = employees.length;
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(a => a.date === today);
  const presentCount = todayAttendance.filter(a => a.status === 'Present').length;
  const pendingLeaves = leaves.filter(l => l.status === 'Pending');

  return (
    <div className="admin-dashboard-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin / HR Executive Overview</h1>
          <p className="page-subtitle">Workforce management, attendance logs & leave approvals</p>
        </div>

        <div className="admin-actions">
          <button className="btn btn-primary" onClick={() => setActiveModule('profile')}>
            <Users size={16} /> Manage Employee Roster
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid-4">
        <MetricCard 
          title="Total Workforce"
          value={totalEmployees}
          subtitle="Active headcount across departments"
          icon={Users}
          trend="+2 New"
          trendColor="success"
        />

        <MetricCard 
          title="Present Today"
          value={`${presentCount} / ${totalEmployees}`}
          subtitle={`${Math.round((presentCount / totalEmployees) * 100)}% attendance rate`}
          icon={Clock}
          trend="On Track"
          trendColor="success"
        />

        <MetricCard 
          title="Pending Approvals"
          value={pendingLeaves.length}
          subtitle="Time-off requests awaiting HR decision"
          icon={Calendar}
          trend={pendingLeaves.length > 0 ? 'Requires Action' : 'All Clear'}
          trendColor={pendingLeaves.length > 0 ? 'warning' : 'success'}
        />

        <MetricCard 
          title="Monthly Payroll Est."
          value="₹2,70,040"
          subtitle="August 2026 total salary distribution"
          icon={DollarSign}
          trend="Processed"
          trendColor="info"
        />
      </div>

      {/* Split Section: Pending Approvals & Today's Attendance Roster */}
      <div className="dashboard-grid-2 margin-top">
        {/* Urgent Leave Approval Queue */}
        <div className="card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title">Pending Leave Requests</h3>
              <p className="card-subtitle">Approve or reject employee time-off applications</p>
            </div>
            <button className="btn btn-sm btn-secondary" onClick={() => setActiveModule('leave')}>
              View All <ArrowRight size={14} />
            </button>
          </div>

          <div className="pending-queue-list">
            {pendingLeaves.length > 0 ? (
              pendingLeaves.map(leave => (
                <div key={leave.id} className="leave-queue-item">
                  <div className="leave-item-info">
                    <div className="emp-badge-avatar">
                      {leave.employeeName.charAt(0)}
                    </div>
                    <div>
                      <strong>{leave.employeeName}</strong>
                      <span className="leave-type-tag">{leave.leaveType} ({leave.daysCount} days)</span>
                      <p className="leave-reason">"{leave.reason}"</p>
                      <span className="leave-dates">{leave.startDate} to {leave.endDate}</span>
                    </div>
                  </div>

                  <div className="leave-queue-actions">
                    <button className="btn btn-sm btn-success" onClick={() => approveLeave(leave.id)}>
                      <CheckCircle2 size={14} /> Approve
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => rejectLeave(leave.id)}>
                      <XCircle size={14} /> Reject
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state-box">
                <CheckCircle2 size={32} color="#10b981" />
                <p>All leave requests have been reviewed!</p>
              </div>
            )}
          </div>
        </div>

        {/* Employee Roster Quick View */}
        <div className="card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title">Employee Roster Directory</h3>
              <p className="card-subtitle">Active staff and current status</p>
            </div>
            <button className="btn btn-sm btn-secondary" onClick={() => setActiveModule('profile')}>
              Full Directory
            </button>
          </div>

          <div className="employee-preview-list">
            {employees.map(emp => {
              const att = attendance.find(a => a.employeeId === emp.id && a.date === today);
              const status = att ? att.status : 'Absent';
              return (
                <div key={emp.id} className="emp-preview-item">
                  <img src={emp.avatar} alt={emp.name} className="avatar avatar-sm" />
                  <div className="emp-preview-details">
                    <strong>{emp.name}</strong>
                    <span>{emp.jobTitle} • {emp.department}</span>
                  </div>
                  <span className={`badge badge-${status === 'Present' ? 'success' : status === 'Half-day' ? 'warning' : 'danger'}`}>
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .margin-top { margin-top: 1.5rem; }

        .dashboard-grid-2 {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 1.5rem;
        }

        .card-header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .pending-queue-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .leave-queue-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem;
          background: #f8fafc;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          gap: 1rem;
        }

        .leave-item-info {
          display: flex;
          gap: 0.85rem;
          align-items: flex-start;
        }

        .emp-badge-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--primary-100);
          color: var(--primary-700);
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .leave-type-tag {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary-600);
          margin-left: 0.4rem;
        }

        .leave-reason {
          font-size: 0.775rem;
          color: var(--text-secondary);
          font-style: italic;
          margin-top: 0.2rem;
        }

        .leave-dates {
          font-size: 0.7rem;
          color: var(--text-muted);
          display: block;
          margin-top: 0.2rem;
        }

        .leave-queue-actions {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .employee-preview-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .emp-preview-item {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.65rem 0.85rem;
          border-radius: var(--radius-sm);
          background: #f8fafc;
        }

        .emp-preview-details {
          flex: 1;
        }

        .emp-preview-details strong {
          display: block;
          font-size: 0.85rem;
        }

        .emp-preview-details span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .empty-state-box {
          text-align: center;
          padding: 2.5rem;
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .dashboard-grid-2 { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

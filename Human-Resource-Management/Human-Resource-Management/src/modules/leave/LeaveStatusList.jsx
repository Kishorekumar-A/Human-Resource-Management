import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Calendar, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export const LeaveStatusList = () => {
  const { leaves, currentUser } = useHRMS();
  const myLeaves = leaves.filter(l => l.employeeId === currentUser?.id);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved': return <span className="badge badge-success"><CheckCircle2 size={12} /> Approved</span>;
      case 'Rejected': return <span className="badge badge-danger"><XCircle size={12} /> Rejected</span>;
      case 'Pending': return <span className="badge badge-warning"><Clock size={12} /> Pending</span>;
      default: return <span className="badge badge-info">{status}</span>;
    }
  };

  return (
    <div className="leave-status-container">
      <div className="card">
        <h3 className="card-title">My Leave History & Status</h3>
        <p className="card-subtitle">Track status of submitted leave applications</p>

        <div className="table-container margin-top">
          <table className="data-table">
            <thead>
              <tr>
                <th>Applied Date</th>
                <th>Leave Type</th>
                <th>Dates & Duration</th>
                <th>Reason / Remarks</th>
                <th>Status</th>
                <th>HR Comments</th>
              </tr>
            </thead>
            <tbody>
              {myLeaves.length > 0 ? (
                myLeaves.map(leave => (
                  <tr key={leave.id}>
                    <td>{leave.appliedDate}</td>
                    <td><strong className="text-primary">{leave.leaveType}</strong></td>
                    <td>
                      <div>
                        <strong>{leave.startDate}</strong> to <strong>{leave.endDate}</strong>
                        <span className="duration-tag">({leave.daysCount} days)</span>
                      </div>
                    </td>
                    <td className="reason-cell">"{leave.reason}"</td>
                    <td>{getStatusBadge(leave.status)}</td>
                    <td>
                      <span className="comments-text">{leave.comments || 'No remarks yet'}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    You haven't submitted any leave applications yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .margin-top { margin-top: 1rem; }
        .duration-tag { font-size: 0.75rem; color: var(--text-muted); margin-left: 0.4rem; }
        .reason-cell { max-width: 250px; font-size: 0.8rem; font-style: italic; color: var(--text-secondary); }
        .comments-text { font-size: 0.775rem; color: var(--text-muted); }
        .empty-cell { text-align: center; padding: 2.5rem; color: var(--text-muted); }
      `}</style>
    </div>
  );
};

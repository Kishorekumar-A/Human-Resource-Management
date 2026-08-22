import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { CheckCircle2, XCircle, MessageSquare, Filter, User } from 'lucide-react';

export const AdminLeaveApprovals = () => {
  const { leaves, approveLeave, rejectLeave } = useHRMS();
  const [filterTab, setFilterTab] = useState('Pending');
  const [commentsMap, setCommentsMap] = useState({});

  const filteredLeaves = leaves.filter(l => {
    if (filterTab === 'All') return true;
    return l.status === filterTab;
  });

  const handleCommentChange = (id, val) => {
    setCommentsMap(prev => ({ ...prev, [id]: val }));
  };

  return (
    <div className="admin-leave-container">
      <div className="card">
        <div className="leave-header-flex">
          <div>
            <h3 className="card-title">Leave Approval Queue & Management</h3>
            <p className="card-subtitle">Review, approve, or reject employee leave applications</p>
          </div>

          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filterTab === 'Pending' ? 'active' : ''}`}
              onClick={() => setFilterTab('Pending')}
            >
              Pending ({leaves.filter(l => l.status === 'Pending').length})
            </button>
            <button 
              className={`filter-tab ${filterTab === 'Approved' ? 'active' : ''}`}
              onClick={() => setFilterTab('Approved')}
            >
              Approved ({leaves.filter(l => l.status === 'Approved').length})
            </button>
            <button 
              className={`filter-tab ${filterTab === 'Rejected' ? 'active' : ''}`}
              onClick={() => setFilterTab('Rejected')}
            >
              Rejected ({leaves.filter(l => l.status === 'Rejected').length})
            </button>
            <button 
              className={`filter-tab ${filterTab === 'All' ? 'active' : ''}`}
              onClick={() => setFilterTab('All')}
            >
              All ({leaves.length})
            </button>
          </div>
        </div>

        <div className="leave-cards-grid margin-top">
          {filteredLeaves.length > 0 ? (
            filteredLeaves.map(leave => (
              <div key={leave.id} className={`card leave-approval-card ${leave.status.toLowerCase()}`}>
                <div className="lac-header">
                  <div className="user-meta">
                    <div className="user-avatar-placeholder">
                      <User size={18} />
                    </div>
                    <div>
                      <strong>{leave.employeeName}</strong>
                      <span>{leave.department} • Applied {leave.appliedDate}</span>
                    </div>
                  </div>

                  <span className={`badge badge-${leave.status === 'Approved' ? 'success' : leave.status === 'Rejected' ? 'danger' : 'warning'}`}>
                    {leave.status}
                  </span>
                </div>

                <div className="lac-body">
                  <div className="lac-detail-row">
                    <span className="lac-type">{leave.leaveType}</span>
                    <span className="lac-duration">{leave.startDate} to {leave.endDate} ({leave.daysCount} days)</span>
                  </div>

                  <p className="lac-reason">"{leave.reason}"</p>
                </div>

                {leave.status === 'Pending' ? (
                  <div className="lac-actions-area">
                    <input 
                      type="text" 
                      className="form-input form-input-sm" 
                      placeholder="Add HR comment / remarks..." 
                      value={commentsMap[leave.id] || ''} 
                      onChange={e => handleCommentChange(leave.id, e.target.value)} 
                    />

                    <div className="btn-group">
                      <button 
                        className="btn btn-sm btn-success" 
                        onClick={() => approveLeave(leave.id, commentsMap[leave.id])}
                      >
                        <CheckCircle2 size={14} /> Approve
                      </button>
                      <button 
                        className="btn btn-sm btn-danger" 
                        onClick={() => rejectLeave(leave.id, commentsMap[leave.id])}
                      >
                        <XCircle size={14} /> Reject
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="lac-comment-resolved">
                    <MessageSquare size={14} className="comment-icon" />
                    <span><strong>HR Note:</strong> {leave.comments || 'No comment provided.'}</span>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="empty-box">
              <CheckCircle2 size={32} color="#10b981" />
              <p>No leave requests in "{filterTab}" state.</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .leave-header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .filter-tabs {
          display: flex;
          background: #f1f5f9;
          padding: 3px;
          border-radius: var(--radius-sm);
          gap: 2px;
        }

        .filter-tab {
          border: none;
          background: transparent;
          padding: 0.4rem 0.8rem;
          font-size: 0.8rem;
          font-weight: 600;
          border-radius: 6px;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .filter-tab.active {
          background: white;
          color: var(--primary-700);
          box-shadow: var(--shadow-sm);
        }

        .leave-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.25rem;
        }

        .leave-approval-card {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .lac-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .user-meta {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .user-avatar-placeholder {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--primary-100);
          color: var(--primary-700);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-meta strong { display: block; font-size: 0.875rem; }
        .user-meta span { font-size: 0.725rem; color: var(--text-muted); }

        .lac-body {
          background: #f8fafc;
          padding: 0.75rem 0.9rem;
          border-radius: var(--radius-sm);
        }

        .lac-detail-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          margin-bottom: 0.4rem;
        }

        .lac-type { font-weight: 700; color: var(--primary-600); }
        .lac-duration { color: var(--text-secondary); }

        .lac-reason {
          font-size: 0.775rem;
          color: var(--text-secondary);
          font-style: italic;
        }

        .lac-actions-area {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .btn-group {
          display: flex;
          gap: 0.5rem;
        }

        .btn-group button { flex: 1; }

        .lac-comment-resolved {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          color: var(--text-secondary);
          background: #f1f5f9;
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
        }

        .empty-box {
          grid-column: 1 / -1;
          text-align: center;
          padding: 3rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

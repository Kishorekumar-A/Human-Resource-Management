import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Filter, Calendar, Search, CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

export const AttendanceTable = () => {
  const { attendance, currentUser, employees } = useHRMS();
  const isAdmin = currentUser?.role === 'HR';

  const [viewType, setViewType] = useState('daily'); // 'daily' or 'weekly'
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchEmployee, setSearchEmployee] = useState('');

  // Filter logs based on role and options
  let logs = isAdmin 
    ? attendance 
    : attendance.filter(a => a.employeeId === currentUser?.id);

  if (statusFilter !== 'All') {
    logs = logs.filter(a => a.status === statusFilter);
  }

  if (isAdmin && searchEmployee) {
    logs = logs.filter(a => a.employeeName.toLowerCase().includes(searchEmployee.toLowerCase()));
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Present': return <span className="badge badge-success"><CheckCircle2 size={12} /> Present</span>;
      case 'Half-day': return <span className="badge badge-warning"><Clock size={12} /> Half-day</span>;
      case 'On Leave': return <span className="badge badge-purple"><Calendar size={12} /> On Leave</span>;
      case 'Absent': return <span className="badge badge-danger"><XCircle size={12} /> Absent</span>;
      default: return <span className="badge badge-info">{status}</span>;
    }
  };

  return (
    <div className="attendance-table-container">
      {/* Table Header Controls */}
      <div className="card table-controls-card">
        <div className="view-type-toggle">
          <button 
            className={`btn btn-sm ${viewType === 'daily' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewType('daily')}
          >
            Daily View Logs
          </button>
          <button 
            className={`btn btn-sm ${viewType === 'weekly' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewType('weekly')}
          >
            Weekly View Summary
          </button>
        </div>

        <div className="filter-group">
          {isAdmin && (
            <div className="search-box">
              <Search size={15} className="search-icon" />
              <input 
                type="text" 
                className="form-input form-input-sm" 
                placeholder="Filter by employee name..." 
                value={searchEmployee} 
                onChange={e => setSearchEmployee(e.target.value)} 
              />
            </div>
          )}

          <div className="select-box">
            <Filter size={15} className="filter-icon" />
            <select 
              className="form-select form-select-sm" 
              value={statusFilter} 
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Present">Present</option>
              <option value="Half-day">Half-day</option>
              <option value="On Leave">On Leave</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="table-container margin-top-sm">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              {isAdmin && <th>Employee Name</th>}
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Work Duration</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.length > 0 ? (
              logs.map(log => (
                <tr key={log.id}>
                  <td><strong>{log.date}</strong></td>
                  {isAdmin && (
                    <td>
                      <div className="emp-table-cell">
                        <strong>{log.employeeName}</strong>
                        <span className="emp-id-sub">{log.employeeId}</span>
                      </div>
                    </td>
                  )}
                  <td>{log.checkIn}</td>
                  <td>{log.checkOut}</td>
                  <td>{log.workHours}</td>
                  <td>{getStatusBadge(log.status)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="empty-table-cell">
                  No attendance records found matching filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-controls-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .view-type-toggle {
          display: flex;
          gap: 0.5rem;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .search-box, .select-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon, .filter-icon {
          position: absolute;
          left: 0.75rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .form-input-sm {
          padding-left: 2.2rem;
          padding-top: 0.4rem;
          padding-bottom: 0.4rem;
          font-size: 0.8rem;
          width: 220px;
        }

        .form-select-sm {
          padding-left: 2.2rem;
          padding-top: 0.4rem;
          padding-bottom: 0.4rem;
          font-size: 0.8rem;
        }

        .emp-table-cell {
          display: flex;
          flex-direction: column;
        }

        .emp-id-sub {
          font-size: 0.725rem;
          color: var(--text-muted);
        }

        .empty-table-cell {
          text-align: center;
          padding: 2.5rem;
          color: var(--text-muted);
        }

        .margin-top-sm {
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
};

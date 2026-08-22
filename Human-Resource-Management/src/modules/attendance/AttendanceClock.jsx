import React, { useState, useEffect } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Clock, CheckCircle, LogOut, Calendar } from 'lucide-react';

export const AttendanceClock = () => {
  const { currentUser, attendance, checkIn, checkOut } = useHRMS();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayRecord = attendance.find(a => a.employeeId === currentUser?.id && a.date === today);
  const isCheckedIn = todayRecord && (todayRecord.status === 'Present' || todayRecord.workHours === 'In Progress');

  return (
    <div className="card attendance-clock-card">
      <div className="clock-left">
        <div className="live-clock">
          <Clock size={28} className="clock-icon" />
          <div className="clock-digits">
            <h2>{time.toLocaleTimeString()}</h2>
            <span className="clock-date">
              <Calendar size={14} /> {time.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      <div className="clock-center">
        <div className="punch-status-badge">
          <span className="status-label">Current Punch Status:</span>
          <span className={`badge badge-${isCheckedIn ? 'success' : 'warning'}`}>
            {isCheckedIn ? 'Checked In' : 'Checked Out / Away'}
          </span>
        </div>
        {todayRecord && (
          <div className="punch-times">
            <span>In: <strong>{todayRecord.checkIn || '--:--'}</strong></span>
            <span>Out: <strong>{todayRecord.checkOut || '--:--'}</strong></span>
            <span>Duration: <strong>{todayRecord.workHours || '0h 00m'}</strong></span>
          </div>
        )}
      </div>

      <div className="clock-right">
        {!isCheckedIn ? (
          <button className="btn btn-success btn-lg" onClick={() => checkIn(currentUser.id)}>
            <CheckCircle size={20} /> Clock In (Start Shift)
          </button>
        ) : (
          <button className="btn btn-danger btn-lg" onClick={() => checkOut(currentUser.id)}>
            <LogOut size={20} /> Clock Out (End Shift)
          </button>
        )}
      </div>

      <style>{`
        .attendance-clock-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.75rem 2rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          border-left: 5px solid var(--primary-600);
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .live-clock {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .clock-icon {
          color: var(--primary-600);
        }

        .clock-digits h2 {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1;
        }

        .clock-date {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.825rem;
          color: var(--text-muted);
          margin-top: 0.3rem;
        }

        .clock-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .punch-status-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
        }

        .status-label {
          color: var(--text-secondary);
        }

        .punch-times {
          display: flex;
          gap: 1rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          background: white;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
        }
      `}</style>
    </div>
  );
};

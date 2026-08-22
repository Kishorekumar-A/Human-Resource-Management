import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { useHRMS } from '../../context/HRMSContext';
import { Calendar, Send, AlertCircle } from 'lucide-react';

export const ApplyLeaveModal = ({ isOpen, onClose }) => {
  const { applyLeave } = useHRMS();

  const [leaveType, setLeaveType] = useState('Paid Leave');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diffTime = Math.abs(e - s);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return isNaN(diffDays) ? 1 : diffDays;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!startDate || !endDate || !reason) {
      setError('Please fill in all required fields.');
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be prior to start date.');
      return;
    }

    applyLeave({
      leaveType,
      startDate,
      endDate,
      daysCount: calculateDays(),
      reason
    });

    setReason('');
    setStartDate('');
    setEndDate('');
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Apply for Leave / Time-Off">
      <form onSubmit={handleSubmit} className="leave-form">
        {error && (
          <div className="form-error-alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Leave Type</label>
          <select 
            className="form-select" 
            value={leaveType} 
            onChange={e => setLeaveType(e.target.value)}
          >
            <option value="Paid Leave">Paid Leave (Annual)</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Unpaid Leave">Unpaid Leave</option>
            <option value="Casual Leave">Casual Leave</option>
          </select>
        </div>

        <div className="grid-2">
          <div className="form-group">
            <label className="form-label">Start Date</label>
            <input 
              type="date" 
              className="form-input" 
              value={startDate} 
              onChange={e => setStartDate(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">End Date</label>
            <input 
              type="date" 
              className="form-input" 
              value={endDate} 
              onChange={e => setEndDate(e.target.value)} 
              required 
            />
          </div>
        </div>

        <div className="days-counter-pill">
          <span>Calculated Leave Duration:</span>
          <strong>{calculateDays()} Day(s)</strong>
        </div>

        <div className="form-group">
          <label className="form-label">Reason & Remarks</label>
          <textarea 
            className="form-textarea" 
            value={reason} 
            onChange={e => setReason(e.target.value)} 
            placeholder="Explain the purpose of your time-off request..." 
            required 
          />
        </div>

        <div className="modal-footer-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            <Send size={16} /> Submit Application
          </button>
        </div>
      </form>

      <style>{`
        .leave-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-error-alert {
          background: var(--danger-bg);
          border: 1px solid var(--danger-border);
          color: var(--danger);
          padding: 0.65rem;
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .days-counter-pill {
          background: var(--primary-50);
          border: 1px solid var(--primary-100);
          padding: 0.65rem 1rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--primary-700);
        }

        .modal-footer-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
        }
      `}</style>
    </Modal>
  );
};

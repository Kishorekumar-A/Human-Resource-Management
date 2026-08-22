import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { LeaveStatusList } from './LeaveStatusList';
import { AdminLeaveApprovals } from './AdminLeaveApprovals';
import { ApplyLeaveModal } from './ApplyLeaveModal';
import { Plus, Calendar, Shield } from 'lucide-react';

export const LeaveModule = () => {
  const { currentUser } = useHRMS();
  const isAdmin = currentUser?.role === 'HR';
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  return (
    <div className="leave-module-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Leave & Time-Off Management</h1>
          <p className="page-subtitle">Submit paid/sick time-off requests and manage team approval workflows</p>
        </div>

        <button className="btn btn-primary" onClick={() => setIsApplyOpen(true)}>
          <Plus size={16} /> Apply For Leave
        </button>
      </div>

      {isAdmin ? <AdminLeaveApprovals /> : <LeaveStatusList />}

      <ApplyLeaveModal isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
    </div>
  );
};

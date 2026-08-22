import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { EmployeeDashboard } from './EmployeeDashboard';
import { AdminDashboard } from './AdminDashboard';

export const DashboardModule = () => {
  const { currentUser } = useHRMS();

  if (!currentUser) return null;

  return (
    <div className="dashboard-module-wrapper">
      {currentUser.role === 'HR' ? <AdminDashboard /> : <EmployeeDashboard />}
    </div>
  );
};

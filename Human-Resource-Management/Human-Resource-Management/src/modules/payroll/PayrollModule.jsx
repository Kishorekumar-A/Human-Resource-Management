import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { EmployeePayrollView } from './EmployeePayrollView';
import { AdminPayrollControl } from './AdminPayrollControl';

export const PayrollModule = () => {
  const { currentUser } = useHRMS();
  const isAdmin = currentUser?.role === 'HR';

  return (
    <div className="payroll-module-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payroll & Salary Management</h1>
          <p className="page-subtitle">Salary slip view, compensation structure, and monthly payout disbursal</p>
        </div>
      </div>

      {isAdmin ? <AdminPayrollControl /> : <EmployeePayrollView />}
    </div>
  );
};

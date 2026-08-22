import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { AttendanceClock } from './AttendanceClock';
import { AttendanceTable } from './AttendanceTable';

export const AttendanceModule = () => {
  const { currentUser } = useHRMS();

  return (
    <div className="attendance-module-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance Tracking & Time Logs</h1>
          <p className="page-subtitle">Punch check-in/out, daily work hours, and workforce attendance matrix</p>
        </div>
      </div>

      <AttendanceClock />
      <AttendanceTable />
    </div>
  );
};

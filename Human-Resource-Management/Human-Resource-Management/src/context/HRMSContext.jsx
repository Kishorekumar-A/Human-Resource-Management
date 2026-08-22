import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialEmployees, initialAttendance, initialLeaves, initialNotifications } from '../data/mockData';
import { logoutUser } from '../services/authApi';

const HRMSContext = createContext();

export const HRMSProvider = ({ children }) => {
  const getStored = (key, fallback) => {
    try {
      const saved = localStorage.getItem(`dayflow_${key}`);
      return saved !== null ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  const [employees, setEmployees] = useState(() => getStored('employees', initialEmployees));
  const [attendance, setAttendance] = useState(() => getStored('attendance', initialAttendance));
  const [leaves, setLeaves] = useState(() => getStored('leaves', initialLeaves));
  const [notifications, setNotifications] = useState(() => getStored('notifications', initialNotifications));
  
  // App starts with NO logged-in user so Welcome Page is shown first
  const [currentUser, setCurrentUser] = useState(() => getStored('currentUser', null));
  const [activeModule, setActiveModule] = useState(() => currentUser ? 'dashboard' : 'auth');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('dayflow_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('dayflow_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('dayflow_leaves', JSON.stringify(leaves));
  }, [leaves]);

  useEffect(() => {
    localStorage.setItem('dayflow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('dayflow_currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  // Auth Operations

  /**
   * Called after a successful backend login.
   * Accepts the user object returned by the backend JWT response.
   * If backendUser is null (offline/demo), falls back to a demo employee.
   */
  const loginWithUser = (backendUser) => {
    let user;

    if (backendUser) {
      // Merge backend user into local shape
      user = {
        id: backendUser.id || backendUser._id,
        loginId: backendUser.loginId,
        name: backendUser.name,
        email: backendUser.email,
        phone: backendUser.phone || '',
        role: backendUser.role || 'Employee',
        jobTitle: backendUser.jobTitle || 'Employee',
        department: backendUser.department || 'General',
        companyName: backendUser.companyName || '',
        companyLogo: backendUser.companyLogo || '',
        joinDate: backendUser.joinDate || new Date().toISOString().split('T')[0],
        avatar: backendUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        isPasswordChanged: backendUser.isPasswordChanged,
        salary: backendUser.salary || {
          basic: 40000,
          hra: 16000,
          allowances: 10000,
          deductions: 4000,
          pf: 3200,
          netSalary: 58800,
        },
        documents: [],
      };

      // Sync into employees list if not already present
      setEmployees(prev => {
        const exists = prev.find(e => e.id === user.id || e.email === user.email);
        return exists ? prev.map(e => (e.email === user.email ? { ...e, ...user } : e)) : [...prev, user];
      });
    } else {
      // Offline demo fallback
      user = {
        id: 'DEMO001',
        loginId: 'DEMO20240001',
        name: 'Demo User',
        email: 'demo@dayflow.com',
        role: 'Employee',
        jobTitle: 'Software Engineer',
        department: 'Engineering',
        joinDate: new Date().toISOString().split('T')[0],
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        salary: { basic: 40000, hra: 16000, allowances: 10000, deductions: 4000, pf: 3200, netSalary: 58800 },
        documents: [],
      };
    }

    setCurrentUser(user);
    setActiveModule('dashboard');
    return { success: true };
  };

  // Keep legacy `login` as an alias for backward compatibility with any other callers
  const login = (email, password, role) => {
    let found = employees.find(e => e.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      found = {
        id: `EMP${Math.floor(100 + Math.random() * 900)}`,
        name: email.split('@')[0].replace('.', ' '),
        email,
        role: role || 'Employee',
        jobTitle: role === 'HR' ? 'HR Manager' : 'Software Engineer',
        department: role === 'HR' ? 'Human Resources' : 'Engineering',
        joinDate: new Date().toISOString().split('T')[0],
        phone: '+91 98000 00000',
        address: 'Dayflow Tech Park',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        salary: { basic: 40000, hra: 16000, allowances: 10000, deductions: 4000, pf: 3200, netSalary: 58800 },
        documents: [],
      };
      setEmployees(prev => [...prev, found]);
    } else {
      found = { ...found, role: role || found.role };
    }
    setCurrentUser(found);
    setActiveModule('dashboard');
    return { success: true };
  };

  const logout = () => {
    logoutUser(); // clear JWT from localStorage
    setCurrentUser(null);
    setActiveModule('auth');
    localStorage.removeItem('dayflow_currentUser');
  };

  const switchRole = (newRole) => {
    if (!currentUser) return;
    const updated = { ...currentUser, role: newRole };
    setCurrentUser(updated);
    setEmployees(prev => prev.map(e => e.id === updated.id ? updated : e));
  };

  // Attendance Operations
  const checkIn = (employeeId) => {
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const emp = employees.find(e => e.id === employeeId) || currentUser;

    const existingIndex = attendance.findIndex(a => a.employeeId === employeeId && a.date === today);

    if (existingIndex >= 0) {
      setAttendance(prev => {
        const copy = [...prev];
        copy[existingIndex] = {
          ...copy[existingIndex],
          checkIn: nowTime,
          status: 'Present',
          workHours: 'In Progress'
        };
        return copy;
      });
    } else {
      const newRecord = {
        id: `ATT${Date.now()}`,
        employeeId: emp.id,
        employeeName: emp.name,
        date: today,
        checkIn: nowTime,
        checkOut: '--:--',
        status: 'Present',
        workHours: 'In Progress'
      };
      setAttendance(prev => [newRecord, ...prev]);
    }

    addNotification({
      title: 'Clock In Successful',
      message: `${emp.name} clocked in at ${nowTime}`,
      type: 'attendance'
    });
  };

  const checkOut = (employeeId) => {
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setAttendance(prev => {
      return prev.map(record => {
        if (record.employeeId === employeeId && (record.date === today || record.workHours === 'In Progress')) {
          return {
            ...record,
            checkOut: nowTime,
            workHours: '8h 30m'
          };
        }
        return record;
      });
    });

    addNotification({
      title: 'Clock Out Recorded',
      message: `Shift completed at ${nowTime}`,
      type: 'attendance'
    });
  };

  // Leave Operations
  const applyLeave = (leaveData) => {
    if (!currentUser) return;
    const newLeave = {
      id: `LR${Date.now()}`,
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      department: currentUser.department,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0],
      comments: '',
      ...leaveData
    };

    setLeaves(prev => [newLeave, ...prev]);

    addNotification({
      title: 'New Leave Request',
      message: `${currentUser.name} applied for ${leaveData.leaveType} (${leaveData.daysCount} day/s)`,
      type: 'leave'
    });
  };

  const approveLeave = (leaveId, comments = '') => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, status: 'Approved', comments: comments || 'Approved by HR Manager' } : l));
    const targetLeave = leaves.find(l => l.id === leaveId);
    if (targetLeave) {
      addNotification({
        title: 'Leave Approved',
        message: `Leave request for ${targetLeave.employeeName} was approved.`,
        type: 'leave'
      });
    }
  };

  const rejectLeave = (leaveId, comments = '') => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, status: 'Rejected', comments: comments || 'Rejected by HR Manager' } : l));
    const targetLeave = leaves.find(l => l.id === leaveId);
    if (targetLeave) {
      addNotification({
        title: 'Leave Rejected',
        message: `Leave request for ${targetLeave.employeeName} was rejected.`,
        type: 'leave'
      });
    }
  };

  // Employee & Salary Updates
  const updateEmployee = (updatedEmp) => {
    setEmployees(prev => prev.map(e => e.id === updatedEmp.id ? updatedEmp : e));
    if (currentUser && currentUser.id === updatedEmp.id) {
      setCurrentUser(updatedEmp);
    }
    addNotification({
      title: 'Profile Updated',
      message: `Employee details for ${updatedEmp.name} have been updated.`,
      type: 'profile'
    });
  };

  const addEmployee = (newEmp) => {
    const created = {
      id: `EMP00${employees.length + 1}`,
      salary: { basic: 40000, hra: 16000, allowances: 10000, deductions: 4000, pf: 3200, netSalary: 58800 },
      documents: [],
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      ...newEmp
    };
    setEmployees(prev => [...prev, created]);
    addNotification({
      title: 'New Employee Added',
      message: `${created.name} onboarded into ${created.department}`,
      type: 'profile'
    });
  };

  const updateSalary = (employeeId, salaryObj) => {
    setEmployees(prev => prev.map(e => {
      if (e.id === employeeId) {
        return { ...e, salary: salaryObj };
      }
      return e;
    }));
    if (currentUser && currentUser.id === employeeId) {
      setCurrentUser(prev => ({ ...prev, salary: salaryObj }));
    }
    addNotification({
      title: 'Payroll Structure Revised',
      message: `Salary breakdown updated for employee ID ${employeeId}`,
      type: 'payroll'
    });
  };

  const addNotification = ({ title, message, type }) => {
    const newNotif = {
      id: `NT${Date.now()}`,
      title,
      message,
      time: 'Just now',
      read: false,
      type: type || 'system'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAllData = () => {
    localStorage.clear();
    setEmployees([]);
    setAttendance([]);
    setLeaves([]);
    setNotifications([]);
    setCurrentUser(null);
    setActiveModule('auth');
  };

  return (
    <HRMSContext.Provider value={{
      currentUser,
      employees,
      attendance,
      leaves,
      notifications,
      activeModule,
      setActiveModule,
      login,
      loginWithUser,
      logout,
      switchRole,
      checkIn,
      checkOut,
      applyLeave,
      approveLeave,
      rejectLeave,
      updateEmployee,
      addEmployee,
      updateSalary,
      markNotificationsRead,
      clearAllData
    }}>
      {children}
    </HRMSContext.Provider>
  );
};

export const useHRMS = () => useContext(HRMSContext);

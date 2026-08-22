import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Mail, Lock, User, IdCard, Shield, ArrowRight, CheckCircle } from 'lucide-react';

export const SignUpForm = ({ onToggleMode }) => {
  const { login } = useHRMS();
  const [empId, setEmpId] = useState(`EMP${Math.floor(100 + Math.random() * 900)}`);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Employee');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !fullName) return;

    setSuccessMsg('Account created successfully! Redirecting to workspace...');
    setTimeout(() => {
      login(email, password, role);
    }, 1200);
  };

  return (
    <div className="auth-form-card card">
      <div className="auth-header">
        <h2>Register New Account</h2>
        <p>Onboard into Dayflow HR Management System</p>
      </div>

      {successMsg && (
        <div className="auth-success-alert">
          <CheckCircle size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label className="form-label">Employee ID</label>
          <div className="input-with-icon">
            <IdCard size={18} className="input-icon" />
            <input 
              type="text" 
              className="form-input" 
              value={empId} 
              onChange={e => setEmpId(e.target.value)} 
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Full Name</label>
          <div className="input-with-icon">
            <User size={18} className="input-icon" />
            <input 
              type="text" 
              className="form-input" 
              value={fullName} 
              onChange={e => setFullName(e.target.value)} 
              placeholder="e.g. Jane Doe" 
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-with-icon">
            <Mail size={18} className="input-icon" />
            <input 
              type="email" 
              className="form-input" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="jane.doe@dayflow.com" 
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input 
              type="password" 
              className="form-input" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="Must follow security rules" 
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Requested Role</label>
          <div className="role-selector">
            <label className={`role-option ${role === 'Employee' ? 'active' : ''}`}>
              <input 
                type="radio" 
                name="role" 
                value="Employee" 
                checked={role === 'Employee'} 
                onChange={() => setRole('Employee')} 
              />
              <span>Employee</span>
            </label>

            <label className={`role-option ${role === 'HR' ? 'active' : ''}`}>
              <input 
                type="radio" 
                name="role" 
                value="HR" 
                checked={role === 'HR'} 
                onChange={() => setRole('HR')} 
              />
              <span>Admin / HR Officer</span>
            </label>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg full-width">
          Create Account <ArrowRight size={18} />
        </button>
      </form>

      <div className="auth-footer">
        <span>Already registered?</span>
        <button type="button" className="link-btn" onClick={onToggleMode}>
          Sign In
        </button>
      </div>
    </div>
  );
};

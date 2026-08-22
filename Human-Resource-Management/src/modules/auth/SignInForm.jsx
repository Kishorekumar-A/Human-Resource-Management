import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Mail, Lock, Shield, Eye, EyeOff, ArrowRight, UserCheck } from 'lucide-react';

export const SignInForm = ({ onToggleMode }) => {
  const { login } = useHRMS();
  const [email, setEmail] = useState('alex.morgan@dayflow.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('Employee');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide valid credentials.');
      return;
    }
    setError('');
    login(email, password, role);
  };

  const handleQuickDemo = (demoType) => {
    if (demoType === 'HR') {
      setEmail('kishore@dayflow.com');
      setPassword('adminPass123');
      setRole('HR');
      login('kishore@dayflow.com', 'adminPass123', 'HR');
    } else {
      setEmail('alex.morgan@dayflow.com');
      setPassword('password123');
      setRole('Employee');
      login('alex.morgan@dayflow.com', 'password123', 'Employee');
    }
  };

  return (
    <div className="auth-form-card card">
      <div className="auth-header">
        <h2>Sign In to Dayflow</h2>
        <p>Access your employee workspace & HR features</p>
      </div>

      {error && <div className="auth-error-alert">{error}</div>}

      {/* Quick Demo Login Preset Buttons */}
      <div className="quick-demo-box">
        <span className="demo-label">Quick Demo Access:</span>
        <div className="demo-btns">
          <button 
            type="button" 
            className="btn btn-sm btn-secondary" 
            onClick={() => handleQuickDemo('Employee')}
          >
            <UserCheck size={14} /> Demo Employee
          </button>
          <button 
            type="button" 
            className="btn btn-sm btn-secondary" 
            onClick={() => handleQuickDemo('HR')}
          >
            <Shield size={14} color="#6366f1" /> Demo HR Admin
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-with-icon">
            <Mail size={18} className="input-icon" />
            <input 
              type="email" 
              className="form-input" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="name@dayflow.com" 
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input 
              type={showPassword ? 'text' : 'password'} 
              className="form-input" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••" 
              required 
            />
            <button 
              type="button" 
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Account Role</label>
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
          Sign In <ArrowRight size={18} />
        </button>
      </form>

      <div className="auth-footer">
        <span>Don't have an account?</span>
        <button type="button" className="link-btn" onClick={onToggleMode}>
          Register / Sign Up
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Mail, Lock, Eye, EyeOff, ArrowRight, LogIn } from 'lucide-react';
import { loginUser } from '../../services/authApi';

export const SignInForm = ({ onToggleMode }) => {
  const { loginWithUser } = useHRMS();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [requiresChange, setRequiresChange] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!loginId || !password) {
      setError('Please enter your Login ID (or Email) and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const result = await loginUser(loginId, password);

      if (result.success) {
        // If backend says password hasn't been changed yet, show a notice
        if (result.requiresPasswordChange) {
          setRequiresChange(true);
        }
        // Merge backend user into HRMS context
        loginWithUser(result.data);
      } else {
        setError(result.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      // Fallback: if backend is down, allow demo login via context
      setError('Cannot reach server. Using offline demo mode.');
      // Try offline demo
      loginWithUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-card card">
      <div className="auth-header">
        <h2>Sign In to Dayflow</h2>
        <p>Access your employee workspace &amp; HR features</p>
      </div>

      {error && <div className="auth-error-alert">{error}</div>}

      {requiresChange && (
        <div className="auth-success-alert" style={{ background: '#fef3c7', borderColor: '#fbbf24', color: '#92400e' }}>
          <LogIn size={18} />
          <span>First login detected — please change your system-generated password after signing in.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        {/* Login ID / Email */}
        <div className="form-group">
          <label className="form-label">Login ID / Email *</label>
          <div className="input-with-icon">
            <Mail size={18} className="input-icon" />
            <input
              id="signin-loginid"
              type="text"
              className="form-input"
              value={loginId}
              onChange={e => setLoginId(e.target.value)}
              placeholder="e.g. OIJODO20220001 or name@company.com"
              autoComplete="username"
              required
            />
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem', display: 'block' }}>
            Format: [CompanyInitials][NameInitials][Year][Serial] — provided by HR
          </span>
        </div>

        {/* Password */}
        <div className="form-group">
          <label className="form-label">Password *</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              id="signin-password"
              type={showPassword ? 'text' : 'password'}
              className="form-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          id="signin-submit"
          type="submit"
          className="btn btn-primary btn-lg full-width"
          disabled={loading}
        >
          {loading ? 'Signing in…' : (<>SIGN IN <ArrowRight size={18} /></>)}
        </button>
      </form>

      <div className="auth-footer">
        <span>Don't have an Account?</span>
        <button type="button" className="link-btn" onClick={onToggleMode}>
          Sign Up
        </button>
      </div>
    </div>
  );
};

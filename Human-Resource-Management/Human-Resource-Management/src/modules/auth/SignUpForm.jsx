import React, { useState, useRef } from 'react';
import { Building2, User, Mail, Phone, Lock, Eye, EyeOff, Upload, CheckCircle, Copy, ArrowRight } from 'lucide-react';
import { registerEmployee } from '../../services/authApi';

export const SignUpForm = ({ onToggleMode }) => {
  const [companyName, setCompanyName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Generated credentials shown to HR after registration
  const [generatedCreds, setGeneratedCreds] = useState(null);

  const fileInputRef = useRef(null);

  // Handle logo file selection
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Logo file must be under 5MB.');
      return;
    }
    setLogoFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setLogoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!companyName || !name || !email || !password || !confirmPassword) {
      setError('All fields marked * are required.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      // Build FormData for multipart (includes logo file)
      const formData = new FormData();
      formData.append('companyName', companyName);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('password', password);
      formData.append('role', 'HR'); // First sign-up creates an HR account
      if (logoFile) formData.append('companyLogo', logoFile);

      const result = await registerEmployee(formData);

      if (result.success) {
        setGeneratedCreds(result.data);
      } else {
        setError(result.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('Cannot reach server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).catch(() => {});
  };

  // ── Success screen: show generated credentials ──────────────────────────────
  if (generatedCreds) {
    return (
      <div className="auth-form-card card">
        <div className="auth-header">
          <h2>Registration Successful!</h2>
          <p>Share these credentials with the employee. This is shown only once.</p>
        </div>

        <div className="auth-success-alert">
          <CheckCircle size={18} />
          <span>Employee <strong>{generatedCreds.name}</strong> has been added to <strong>{generatedCreds.companyName}</strong>.</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1rem 0' }}>
          <div style={credBoxStyle}>
            <span style={credLabelStyle}>Login ID</span>
            <div style={credValueRowStyle}>
              <code style={credCodeStyle}>{generatedCreds.loginId}</code>
              <button
                type="button"
                style={copyBtnStyle}
                onClick={() => copyToClipboard(generatedCreds.loginId)}
                title="Copy Login ID"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>

          <div style={credBoxStyle}>
            <span style={credLabelStyle}>Temporary Password</span>
            <div style={credValueRowStyle}>
              <code style={credCodeStyle}>{generatedCreds.temporaryPassword}</code>
              <button
                type="button"
                style={copyBtnStyle}
                onClick={() => copyToClipboard(generatedCreds.temporaryPassword)}
                title="Copy password"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0.5rem 0.75rem', background: '#fef3c7', borderRadius: '6px', border: '1px solid #fbbf24' }}>
            ⚠️ The employee must change this password on first login.
          </div>
        </div>

        <button type="button" className="btn btn-primary btn-lg full-width" onClick={onToggleMode}>
          Go to Sign In <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  // ── Registration form ───────────────────────────────────────────────────────
  return (
    <div className="auth-form-card card">
      <div className="auth-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          {/* Company Logo preview / upload trigger */}
          <div
            id="logo-upload-trigger"
            style={logoUploadStyle}
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
            title="Upload Company Logo"
          >
            {logoPreview ? (
              <img src={logoPreview} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }} />
            ) : (
              <Upload size={20} color="#6366f1" />
            )}
          </div>
          <div style={{ textAlign: 'left' }}>
            <h2 style={{ marginBottom: 0 }}>Sign Up</h2>
            <p style={{ margin: 0 }}>HR Officer Registration</p>
          </div>
        </div>

        <button
          type="button"
          style={uploadBtnStyle}
          onClick={() => fileInputRef.current && fileInputRef.current.click()}
        >
          <Upload size={13} /> Upload Logo
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleLogoChange}
          id="company-logo-input"
        />
      </div>

      {error && <div className="auth-error-alert">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        {/* Company Name */}
        <div className="form-group">
          <label className="form-label">Company Name *</label>
          <div className="input-with-icon">
            <Building2 size={18} className="input-icon" />
            <input
              id="signup-company"
              type="text"
              className="form-input"
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              placeholder="e.g. Odoo India"
              required
            />
          </div>
        </div>

        {/* Full Name */}
        <div className="form-group">
          <label className="form-label">Name *</label>
          <div className="input-with-icon">
            <User size={18} className="input-icon" />
            <input
              id="signup-name"
              type="text"
              className="form-input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. John Doe"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label">Email *</label>
          <div className="input-with-icon">
            <Mail size={18} className="input-icon" />
            <input
              id="signup-email"
              type="email"
              className="form-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="john@company.com"
              required
            />
          </div>
        </div>

        {/* Phone */}
        <div className="form-group">
          <label className="form-label">Phone</label>
          <div className="input-with-icon">
            <Phone size={18} className="input-icon" />
            <input
              id="signup-phone"
              type="tel"
              className="form-input"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+91 98000 00000"
            />
          </div>
        </div>

        {/* Password */}
        <div className="form-group">
          <label className="form-label">Password *</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              className="form-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label className="form-label">Confirm Password *</label>
          <div className="input-with-icon">
            <Lock size={18} className="input-icon" />
            <input
              id="signup-confirm-password"
              type={showConfirm ? 'text' : 'password'}
              className="form-input"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirm(!showConfirm)}
              aria-label="Toggle confirm password visibility"
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          id="signup-submit"
          type="submit"
          className="btn btn-primary btn-lg full-width"
          disabled={loading}
        >
          {loading ? 'Registering…' : (<>Sign Up <ArrowRight size={18} /></>)}
        </button>
      </form>

      <div className="auth-footer">
        <span>Already have an account?</span>
        <button type="button" className="link-btn" onClick={onToggleMode}>
          Sign In
        </button>
      </div>
    </div>
  );
};

// ── Inline styles (only for new elements added, keeps existing classes intact) ─
const credBoxStyle = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '0.65rem 0.9rem',
};
const credLabelStyle = {
  display: 'block',
  fontSize: '0.72rem',
  fontWeight: '700',
  color: '#64748b',
  marginBottom: '0.25rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};
const credValueRowStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
};
const credCodeStyle = {
  fontFamily: 'monospace',
  fontSize: '1rem',
  fontWeight: '700',
  color: '#1e1b4b',
  letterSpacing: '0.05em',
};
const copyBtnStyle = {
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  color: '#6366f1',
  display: 'flex',
  alignItems: 'center',
};
const logoUploadStyle = {
  width: '52px',
  height: '52px',
  border: '2px dashed #6366f1',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  overflow: 'hidden',
  flexShrink: 0,
};
const uploadBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.4rem',
  background: 'transparent',
  border: '1px solid var(--border-color)',
  borderRadius: '6px',
  padding: '0.3rem 0.75rem',
  fontSize: '0.775rem',
  color: 'var(--text-secondary)',
  cursor: 'pointer',
  margin: '0.5rem auto 0',
};

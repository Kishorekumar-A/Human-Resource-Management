import React, { useState } from 'react';
import { SignInForm } from './SignInForm';
import { SignUpForm } from './SignUpForm';
import { ShieldCheck, Users, Clock, Award } from 'lucide-react';

export const AuthModule = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="auth-module-wrapper">
      <div className="auth-hero-side">
        <div className="hero-content">
          <div className="hero-logo">
            <span className="logo-symbol">D</span>
            <h1>Dayflow HRMS</h1>
          </div>
          <h2>Every workday, perfectly aligned.</h2>
          <p>
            Streamline employee onboarding, attendance tracking, leave workflows, 
            and payroll processing with role-based security.
          </p>

          <div className="hero-features">
            <div className="feature-item">
              <ShieldCheck size={22} className="feature-icon" />
              <div>
                <strong>Role-Based Access</strong>
                <span>Granular permissions for Admins & Employees</span>
              </div>
            </div>

            <div className="feature-item">
              <Clock size={22} className="feature-icon" />
              <div>
                <strong>Attendance & Leave Tracking</strong>
                <span>Real-time check-in, weekly logs & approval queues</span>
              </div>
            </div>

            <div className="feature-item">
              <Award size={22} className="feature-icon" />
              <div>
                <strong>Payroll Visibility</strong>
                <span>Instant salary slips & compensation breakdown</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        {isSignUp ? (
          <SignUpForm onToggleMode={() => setIsSignUp(false)} />
        ) : (
          <SignInForm onToggleMode={() => setIsSignUp(true)} />
        )}
      </div>

      <style>{`
        .auth-module-wrapper {
          display: flex;
          min-height: calc(100vh - 120px);
          background: #ffffff;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-color);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .auth-hero-side {
          flex: 1.1;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 100%);
          color: white;
          padding: 3.5rem 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .auth-hero-side::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.25) 0%, transparent 60%);
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 520px;
        }

        .hero-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .logo-symbol {
          width: 44px;
          height: 44px;
          background: white;
          color: var(--primary-700);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.5rem;
        }

        .hero-logo h1 {
          font-size: 1.75rem;
          font-weight: 800;
          color: white;
        }

        .hero-content h2 {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 1rem;
          color: #e0e7ff;
        }

        .hero-content p {
          font-size: 1rem;
          color: #c7d2fe;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }

        .hero-features {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.08);
          padding: 1rem 1.25rem;
          border-radius: var(--radius-md);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .feature-icon {
          color: #818cf8;
          margin-top: 2px;
        }

        .feature-item strong {
          display: block;
          font-size: 0.95rem;
          color: white;
        }

        .feature-item span {
          font-size: 0.8rem;
          color: #a5b4fc;
        }

        .auth-form-side {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem;
          background: #f8fafc;
        }

        .auth-form-card {
          width: 100%;
          max-width: 440px;
          background: white;
          padding: 2.25rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
        }

        .auth-header {
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .auth-header h2 {
          font-size: 1.45rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .auth-header p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .quick-demo-box {
          background: #f1f5f9;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          margin-bottom: 1.25rem;
        }

        .demo-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 0.4rem;
        }

        .demo-btns {
          display: flex;
          gap: 0.5rem;
        }

        .demo-btns button {
          flex: 1;
        }

        .auth-error-alert {
          background: var(--danger-bg);
          border: 1px solid var(--danger-border);
          color: var(--danger);
          padding: 0.65rem 0.9rem;
          border-radius: var(--radius-sm);
          font-size: 0.825rem;
          margin-bottom: 1rem;
        }

        .auth-success-alert {
          background: var(--success-bg);
          border: 1px solid var(--success-border);
          color: var(--success);
          padding: 0.65rem 0.9rem;
          border-radius: var(--radius-sm);
          font-size: 0.825rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 0.9rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon .form-input {
          padding-left: 2.6rem;
        }

        .password-toggle {
          position: absolute;
          right: 0.9rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }

        .role-selector {
          display: flex;
          gap: 0.75rem;
        }

        .role-option {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 0.85rem;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          font-size: 0.825rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
        }

        .role-option.active {
          border-color: var(--primary-600);
          background: var(--primary-50);
          color: var(--primary-700);
        }

        .full-width {
          width: 100%;
          margin-top: 0.5rem;
        }

        .auth-footer {
          margin-top: 1.5rem;
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
        }

        .link-btn {
          background: transparent;
          border: none;
          color: var(--primary-600);
          font-weight: 700;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .auth-hero-side { display: none; }
        }
      `}</style>
    </div>
  );
};

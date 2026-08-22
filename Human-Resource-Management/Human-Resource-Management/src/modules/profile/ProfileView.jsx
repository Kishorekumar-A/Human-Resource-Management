import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { ProfileEditModal } from './ProfileEditModal';
import { 
  User, Briefcase, DollarSign, FileText, Edit, 
  Mail, Phone, MapPin, Calendar, ShieldCheck, Download
} from 'lucide-react';

export const ProfileView = ({ selectedEmployee }) => {
  const { currentUser } = useHRMS();
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditOpen, setIsEditOpen] = useState(false);

  const emp = selectedEmployee || currentUser;
  const canEdit = currentUser?.role === 'HR' || currentUser?.id === emp.id;

  return (
    <div className="profile-view-container">
      {/* Employee Profile Header Card */}
      <div className="card profile-header-card">
        <div className="profile-avatar-wrap">
          <img src={emp.avatar} alt={emp.name} className="avatar avatar-xl" />
          <span className={`role-badge-tag ${emp.role === 'HR' ? 'hr' : 'emp'}`}>
            {emp.role === 'HR' ? 'HR Manager' : 'Employee'}
          </span>
        </div>

        <div className="profile-header-info">
          <div className="header-name-row">
            <h2>{emp.name}</h2>
            <span className="emp-id-badge">{emp.id}</span>
          </div>
          <p className="job-title-line">{emp.jobTitle} • <strong>{emp.department}</strong></p>
          
          <div className="meta-chips">
            <span><Mail size={14} /> {emp.email}</span>
            <span><Phone size={14} /> {emp.phone}</span>
            <span><Calendar size={14} /> Joined {emp.joinDate}</span>
          </div>
        </div>

        {canEdit && (
          <div className="profile-header-actions">
            <button className="btn btn-secondary" onClick={() => setIsEditOpen(true)}>
              <Edit size={16} /> Edit Profile
            </button>
          </div>
        )}
      </div>

      {/* Tabs Bar */}
      <div className="profile-tabs-bar">
        <button 
          className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
          onClick={() => setActiveTab('personal')}
        >
          <User size={16} /> Personal Details
        </button>

        <button 
          className={`tab-btn ${activeTab === 'job' ? 'active' : ''}`}
          onClick={() => setActiveTab('job')}
        >
          <Briefcase size={16} /> Job Details
        </button>

        <button 
          className={`tab-btn ${activeTab === 'salary' ? 'active' : ''}`}
          onClick={() => setActiveTab('salary')}
        >
          <DollarSign size={16} /> Salary Structure
        </button>

        <button 
          className={`tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
          onClick={() => setActiveTab('documents')}
        >
          <FileText size={16} /> Documents ({emp.documents?.length || 0})
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="card profile-tab-content">
        {activeTab === 'personal' && (
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Full Legal Name</span>
              <strong className="detail-value">{emp.name}</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Employee ID Code</span>
              <strong className="detail-value">{emp.id}</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Official Email</span>
              <strong className="detail-value">{emp.email}</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Phone Contact</span>
              <strong className="detail-value">{emp.phone}</strong>
            </div>

            <div className="detail-item full-width-item">
              <span className="detail-label">Residential Address</span>
              <strong className="detail-value">{emp.address}</strong>
            </div>
          </div>
        )}

        {activeTab === 'job' && (
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Designation / Role</span>
              <strong className="detail-value">{emp.jobTitle}</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Department</span>
              <strong className="detail-value">{emp.department}</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Date of Joining</span>
              <strong className="detail-value">{emp.joinDate}</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Work Status</span>
              <strong className="detail-value text-success">Full-Time Active</strong>
            </div>

            <div className="detail-item">
              <span className="detail-label">Work Location</span>
              <strong className="detail-value">Dayflow HQ - Tech City</strong>
            </div>
          </div>
        )}

        {activeTab === 'salary' && (
          <div className="salary-breakdown-box">
            <div className="salary-summary-banner">
              <div>
                <span>Monthly Net Take-Home Salary</span>
                <h2>₹{emp.salary?.netSalary?.toLocaleString()} / month</h2>
              </div>
              <span className="badge badge-success">Active Payband</span>
            </div>

            <div className="table-container margin-top-sm">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Type</th>
                    <th>Amount (₹ / Month)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Basic Salary</td>
                    <td><span className="badge badge-info">Base</span></td>
                    <td>₹{emp.salary?.basic?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>House Rent Allowance (HRA)</td>
                    <td><span className="badge badge-info">Allowance</span></td>
                    <td>₹{emp.salary?.hra?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Special Allowances</td>
                    <td><span className="badge badge-info">Allowance</span></td>
                    <td>₹{emp.salary?.allowances?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Provident Fund (PF) Contribution</td>
                    <td><span className="badge badge-warning">Deduction</span></td>
                    <td>-₹{emp.salary?.pf?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Professional Tax & Deductions</td>
                    <td><span className="badge badge-warning">Deduction</span></td>
                    <td>-₹{emp.salary?.deductions?.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="documents-list">
            {emp.documents && emp.documents.length > 0 ? (
              emp.documents.map((doc, idx) => (
                <div key={idx} className="doc-card-item">
                  <div className="doc-icon">
                    <FileText size={20} />
                  </div>
                  <div className="doc-meta">
                    <strong>{doc.name}</strong>
                    <span>{doc.size} • Uploaded {doc.date}</span>
                  </div>
                  <button className="btn btn-sm btn-secondary" onClick={() => alert(`Downloading ${doc.name}...`)}>
                    <Download size={14} /> Download
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-docs">
                <FileText size={32} color="#cbd5e1" />
                <p>No documents uploaded for this profile yet.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <ProfileEditModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        employee={emp} 
      />

      <style>{`
        .profile-header-card {
          display: flex;
          align-items: center;
          gap: 2rem;
          padding: 2rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .profile-avatar-wrap {
          position: relative;
        }

        .role-badge-tag {
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.65rem;
          font-weight: 800;
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }

        .role-badge-tag.hr { background: #fef3c7; color: #92400e; }
        .role-badge-tag.emp { background: #e0e7ff; color: #3730a3; }

        .profile-header-info {
          flex: 1;
        }

        .header-name-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .header-name-row h2 {
          font-size: 1.6rem;
          font-weight: 800;
        }

        .emp-id-badge {
          background: #f1f5f9;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .job-title-line {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .meta-chips {
          display: flex;
          gap: 1.25rem;
          margin-top: 0.85rem;
          flex-wrap: wrap;
        }

        .meta-chips span {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.825rem;
          color: var(--text-muted);
        }

        .profile-tabs-bar {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.5rem;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.1rem;
          border: none;
          background: transparent;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all 0.15s;
        }

        .tab-btn:hover {
          background: var(--bg-surface-hover);
        }

        .tab-btn.active {
          background: var(--primary-50);
          color: var(--primary-700);
        }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .detail-label {
          font-size: 0.775rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
        }

        .detail-value {
          font-size: 0.95rem;
          color: var(--text-primary);
        }

        .full-width-item {
          grid-column: 1 / -1;
        }

        .salary-summary-banner {
          background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
          color: white;
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .salary-summary-banner span { font-size: 0.85rem; opacity: 0.9; }
        .salary-summary-banner h2 { font-size: 1.8rem; font-weight: 800; margin-top: 0.2rem; }

        .margin-top-sm { margin-top: 1rem; }

        .documents-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .doc-card-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1.1rem;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          background: #f8fafc;
        }

        .doc-icon {
          width: 40px;
          height: 40px;
          background: white;
          color: var(--primary-600);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .doc-meta { flex: 1; }
        .doc-meta strong { display: block; font-size: 0.875rem; }
        .doc-meta span { font-size: 0.75rem; color: var(--text-muted); }

        .empty-docs {
          text-align: center;
          padding: 2rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

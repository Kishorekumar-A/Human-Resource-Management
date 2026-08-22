import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { ProfileView } from './ProfileView';
import { Modal } from '../../components/common/Modal';
import { Users, UserPlus, Search, Upload, Image as ImageIcon } from 'lucide-react';

export const ProfileModule = () => {
  const { employees, currentUser, addEmployee } = useHRMS();
  const isAdmin = currentUser?.role === 'HR';
  const [selectedEmpId, setSelectedEmpId] = useState(currentUser?.id || employees[0]?.id);
  const [searchQuery, setSearchQuery] = useState('');

  // Add Employee Modal state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('Engineering');
  const [newRole, setNewRole] = useState('Employee');
  const [avatarPreview, setAvatarPreview] = useState('');

  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.jobTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedEmployee = employees.find(e => e.id === selectedEmpId) || currentUser;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateEmployee = (e) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    addEmployee({
      name: newName,
      email: newEmail,
      phone: newPhone || '+91 98000 12345',
      address: newAddress || 'Dayflow Headquarters, Sector 4',
      jobTitle: newTitle || 'Associate Specialist',
      department: newDept,
      role: newRole,
      avatar: avatarPreview || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      joinDate: new Date().toISOString().split('T')[0]
    });

    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewAddress('');
    setNewTitle('');
    setAvatarPreview('');
    setIsAddOpen(false);
  };

  return (
    <div className="profile-module-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Employee Profile Management</h1>
          <p className="page-subtitle">View and update employee records, job roles, salary structure & documents</p>
        </div>

        {isAdmin && (
          <button className="btn btn-primary" onClick={() => setIsAddOpen(true)}>
            <UserPlus size={16} /> Onboard New Employee
          </button>
        )}
      </div>

      <div className={`profile-layout ${isAdmin ? 'with-directory' : ''}`}>
        {/* Admin Employee Directory Sidebar */}
        {isAdmin && (
          <aside className="card directory-sidebar">
            <div className="directory-header">
              <h3>Employee Directory ({employees.length})</h3>
              <div className="search-input-box">
                <Search size={16} className="search-icon" />
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Search staff..." 
                  value={searchQuery} 
                  onChange={e => setSearchQuery(e.target.value)} 
                />
              </div>
            </div>

            <div className="directory-list">
              {filteredEmployees.map(emp => (
                <div 
                  key={emp.id} 
                  className={`directory-item ${selectedEmpId === emp.id ? 'active' : ''}`}
                  onClick={() => setSelectedEmpId(emp.id)}
                >
                  <img src={emp.avatar} alt={emp.name} className="avatar avatar-sm" />
                  <div className="dir-info">
                    <strong>{emp.name}</strong>
                    <span>{emp.jobTitle}</span>
                  </div>
                  {emp.role === 'HR' && <span className="badge badge-purple">HR</span>}
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Selected Employee Main View */}
        <main className="profile-main">
          <ProfileView selectedEmployee={selectedEmployee} />
        </main>
      </div>

      {/* Add New Employee Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Onboard New Employee">
        <form onSubmit={handleCreateEmployee} className="add-emp-form">
          {/* Profile Picture Upload Field */}
          <div className="form-group">
            <label className="form-label">Upload Profile Picture</label>
            <div className="avatar-upload-box">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Preview" className="avatar avatar-lg" />
              ) : (
                <div className="avatar-placeholder-upload">
                  <ImageIcon size={24} color="#94a3b8" />
                </div>
              )}
              <div className="upload-input-wrap">
                <input 
                  type="file" 
                  accept="image/*" 
                  id="avatar-file-input"
                  className="file-input-hidden" 
                  onChange={handleFileChange} 
                />
                <label htmlFor="avatar-file-input" className="btn btn-sm btn-secondary">
                  <Upload size={14} /> {avatarPreview ? 'Change Image' : 'Select Local Image'}
                </label>
                <span className="file-hint">JPEG, PNG or WEBP (Max 5MB)</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={newName} 
              onChange={e => setNewName(e.target.value)} 
              placeholder="e.g. Michael Scott" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Official Email</label>
            <input 
              type="email" 
              className="form-input" 
              value={newEmail} 
              onChange={e => setNewEmail(e.target.value)} 
              placeholder="michael@dayflow.com" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input 
              type="tel" 
              className="form-input" 
              value={newPhone} 
              onChange={e => setNewPhone(e.target.value)} 
              placeholder="e.g. +91 98765 43210" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Residential Address</label>
            <textarea 
              className="form-textarea" 
              value={newAddress} 
              onChange={e => setNewAddress(e.target.value)} 
              placeholder="Enter complete residential address..." 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Job Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={newTitle} 
              onChange={e => setNewTitle(e.target.value)} 
              placeholder="e.g. Senior Software Engineer" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Department</label>
            <select 
              className="form-select" 
              value={newDept} 
              onChange={e => setNewDept(e.target.value)}
            >
              <option value="Engineering">Engineering</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Product Design">Product Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Assign Role</label>
            <select 
              className="form-select" 
              value={newRole} 
              onChange={e => setNewRole(e.target.value)}
            >
              <option value="Employee">Employee</option>
              <option value="HR">Admin / HR Officer</option>
            </select>
          </div>

          <div className="modal-footer-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setIsAddOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <UserPlus size={16} /> Save & Onboard
            </button>
          </div>
        </form>
      </Modal>

      <style>{`
        .profile-layout.with-directory {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 1.5rem;
        }

        .directory-sidebar {
          padding: 1.25rem;
          height: fit-content;
        }

        .directory-header h3 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
        }

        .search-input-box {
          position: relative;
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
        }

        .search-icon {
          position: absolute;
          left: 0.75rem;
          color: var(--text-muted);
        }

        .search-input-box input {
          padding-left: 2.3rem;
        }

        .directory-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-height: 500px;
          overflow-y: auto;
        }

        .directory-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.85rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: background 0.15s;
        }

        .directory-item:hover {
          background: var(--bg-surface-hover);
        }

        .directory-item.active {
          background: var(--primary-50);
          border: 1px solid var(--primary-100);
        }

        .dir-info {
          flex: 1;
        }

        .dir-info strong {
          display: block;
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .dir-info span {
          font-size: 0.725rem;
          color: var(--text-muted);
        }

        .add-emp-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .avatar-upload-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: #f8fafc;
          padding: 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px dashed var(--border-color);
        }

        .avatar-placeholder-upload {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .upload-input-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .file-input-hidden {
          display: none;
        }

        .file-hint {
          font-size: 0.725rem;
          color: var(--text-muted);
        }

        @media (max-width: 950px) {
          .profile-layout.with-directory {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

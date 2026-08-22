import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { useHRMS } from '../../context/HRMSContext';
import { Save, Upload, Image as ImageIcon } from 'lucide-react';

export const ProfileEditModal = ({ isOpen, onClose, employee }) => {
  const { updateEmployee, currentUser } = useHRMS();
  const isAdmin = currentUser?.role === 'HR';

  const [name, setName] = useState(employee?.name || '');
  const [phone, setPhone] = useState(employee?.phone || '');
  const [address, setAddress] = useState(employee?.address || '');
  const [avatar, setAvatar] = useState(employee?.avatar || '');
  const [jobTitle, setJobTitle] = useState(employee?.jobTitle || '');
  const [department, setDepartment] = useState(employee?.department || '');
  const [basicSalary, setBasicSalary] = useState(employee?.salary?.basic || 40000);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employee) return;

    const updated = {
      ...employee,
      name: isAdmin ? name : employee.name,
      phone,
      address,
      avatar: avatar || employee.avatar,
      jobTitle: isAdmin ? jobTitle : employee.jobTitle,
      department: isAdmin ? department : employee.department,
      salary: isAdmin ? {
        ...employee.salary,
        basic: Number(basicSalary),
        netSalary: Number(basicSalary) * 1.48
      } : employee.salary
    };

    updateEmployee(updated);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isAdmin ? `Edit Employee (${employee?.name})` : 'Edit My Profile Details'}>
      <form onSubmit={handleSubmit} className="profile-edit-form">
        {!isAdmin && (
          <div className="form-info-notice">
            <p><strong>Employee Self-Service Mode:</strong> You can edit contact info, address, and profile picture. Job title & compensation changes require HR Admin privileges.</p>
          </div>
        )}

        {/* Profile Picture Upload Field */}
        <div className="form-group">
          <label className="form-label">Profile Picture Image</label>
          <div className="avatar-upload-box">
            <img src={avatar || employee?.avatar} alt="Avatar Preview" className="avatar avatar-lg" />
            <div className="upload-input-wrap">
              <input 
                type="file" 
                accept="image/*" 
                id="edit-avatar-file-input"
                className="file-input-hidden" 
                onChange={handleFileChange} 
              />
              <label htmlFor="edit-avatar-file-input" className="btn btn-sm btn-secondary">
                <Upload size={14} /> Browse Image File
              </label>
              <span className="file-hint">Select a photo from your computer</span>
            </div>
          </div>
        </div>

        {isAdmin && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input 
            type="text" 
            className="form-input" 
            value={phone} 
            onChange={e => setPhone(e.target.value)} 
            required 
          />
        </div>

        <div className="form-group">
          <label className="form-label">Residential Address</label>
          <textarea 
            className="form-textarea" 
            value={address} 
            onChange={e => setAddress(e.target.value)} 
            required 
          />
        </div>

        {isAdmin && (
          <>
            <div className="form-group">
              <label className="form-label">Job Title</label>
              <input 
                type="text" 
                className="form-input" 
                value={jobTitle} 
                onChange={e => setJobTitle(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <select 
                className="form-select" 
                value={department} 
                onChange={e => setDepartment(e.target.value)}
              >
                <option value="Engineering">Engineering</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Product Design">Product Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Basic Salary (₹/month)</label>
              <input 
                type="number" 
                className="form-input" 
                value={basicSalary} 
                onChange={e => setBasicSalary(e.target.value)} 
                required 
              />
            </div>
          </>
        )}

        <div className="modal-footer-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            <Save size={16} /> Save Changes
          </button>
        </div>
      </form>

      <style>{`
        .profile-edit-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-info-notice {
          background: var(--info-bg);
          border: 1px solid var(--info-border);
          padding: 0.75rem 0.9rem;
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          color: #0369a1;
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

        .modal-footer-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
        }
      `}</style>
    </Modal>
  );
};

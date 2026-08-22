import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Modal } from '../../components/common/Modal';
import { Edit3, CheckCircle, DollarSign, Users, Award, FileSpreadsheet } from 'lucide-react';

export const AdminPayrollControl = () => {
  const { employees, updateSalary } = useHRMS();
  const [editingEmp, setEditingEmp] = useState(null);

  const [basic, setBasic] = useState(40000);
  const [hra, setHra] = useState(16000);
  const [allowances, setAllowances] = useState(10000);
  const [pf, setPf] = useState(3200);
  const [deductions, setDeductions] = useState(4000);

  const openEditor = (emp) => {
    setEditingEmp(emp);
    setBasic(emp.salary?.basic || 40000);
    setHra(emp.salary?.hra || 16000);
    setAllowances(emp.salary?.allowances || 10000);
    setPf(emp.salary?.pf || 3200);
    setDeductions(emp.salary?.deductions || 4000);
  };

  const handleSaveSalary = (e) => {
    e.preventDefault();
    if (!editingEmp) return;

    const netSalary = Number(basic) + Number(hra) + Number(allowances) - Number(pf) - Number(deductions);

    updateSalary(editingEmp.id, {
      basic: Number(basic),
      hra: Number(hra),
      allowances: Number(allowances),
      pf: Number(pf),
      deductions: Number(deductions),
      netSalary
    });

    setEditingEmp(null);
  };

  const totalMonthlyCost = employees.reduce((acc, e) => acc + (e.salary?.netSalary || 58800), 0);

  return (
    <div className="admin-payroll-container">
      {/* Overview Cards */}
      <div className="grid-3">
        <div className="card">
          <span className="card-subtitle">Total Monthly Payroll Outflow</span>
          <h2 className="payroll-stat-val">₹{totalMonthlyCost.toLocaleString()}</h2>
          <span className="badge badge-success">August 2026 Processed</span>
        </div>

        <div className="card">
          <span className="card-subtitle">Payroll Count</span>
          <h2 className="payroll-stat-val">{employees.length} Staff Members</h2>
          <span className="badge badge-info">100% Tax Compliant</span>
        </div>

        <div className="card">
          <span className="card-subtitle">Payout Status</span>
          <h2 className="payroll-stat-val">Ready for Disbursal</h2>
          <button className="btn btn-sm btn-primary margin-top-xs" onClick={() => alert('Monthly direct bank transfer initiated!')}>
            <DollarSign size={14} /> Process All Slips
          </button>
        </div>
      </div>

      {/* Roster Salary Structure Table */}
      <div className="card margin-top">
        <div className="card-header-flex">
          <div>
            <h3 className="card-title">Employee Salary Structures</h3>
            <p className="card-subtitle">Adjust basic pay, allowances, and tax deductions per employee</p>
          </div>
        </div>

        <div className="table-container margin-top-sm">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Basic Pay</th>
                <th>HRA</th>
                <th>Allowances</th>
                <th>PF & Taxes</th>
                <th>Net Take-Home</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td>
                    <div className="emp-table-cell">
                      <strong>{emp.name}</strong>
                      <span>{emp.jobTitle} • {emp.department}</span>
                    </div>
                  </td>
                  <td>₹{emp.salary?.basic?.toLocaleString()}</td>
                  <td>₹{emp.salary?.hra?.toLocaleString()}</td>
                  <td>₹{emp.salary?.allowances?.toLocaleString()}</td>
                  <td className="text-danger">-₹{((emp.salary?.pf || 0) + (emp.salary?.deductions || 0)).toLocaleString()}</td>
                  <td><strong className="text-primary">₹{emp.salary?.netSalary?.toLocaleString()}</strong></td>
                  <td>
                    <button className="btn btn-sm btn-secondary" onClick={() => openEditor(emp)}>
                      <Edit3 size={14} /> Edit Structure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Structure Editor Modal */}
      {editingEmp && (
        <Modal 
          isOpen={!!editingEmp} 
          onClose={() => setEditingEmp(null)} 
          title={`Edit Salary Structure (${editingEmp.name})`}
        >
          <form onSubmit={handleSaveSalary} className="salary-edit-form">
            <div className="form-group">
              <label className="form-label">Basic Salary (₹)</label>
              <input 
                type="number" 
                className="form-input" 
                value={basic} 
                onChange={e => setBasic(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">House Rent Allowance - HRA (₹)</label>
              <input 
                type="number" 
                className="form-input" 
                value={hra} 
                onChange={e => setHra(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Special Allowances (₹)</label>
              <input 
                type="number" 
                className="form-input" 
                value={allowances} 
                onChange={e => setAllowances(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Provident Fund - PF Contribution (₹)</label>
              <input 
                type="number" 
                className="form-input" 
                value={pf} 
                onChange={e => setPf(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Professional Tax & Deductions (₹)</label>
              <input 
                type="number" 
                className="form-input" 
                value={deductions} 
                onChange={e => setDeductions(e.target.value)} 
                required 
              />
            </div>

            <div className="calculated-net-preview">
              <span>Preview Net Salary:</span>
              <h3>₹{(Number(basic) + Number(hra) + Number(allowances) - Number(pf) - Number(deductions)).toLocaleString()}</h3>
            </div>

            <div className="modal-footer-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setEditingEmp(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save & Update Payroll
              </button>
            </div>
          </form>
        </Modal>
      )}

      <style>{`
        .payroll-stat-val {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
          margin: 0.2rem 0 0.5rem 0;
        }

        .margin-top { margin-top: 1.5rem; }
        .margin-top-xs { margin-top: 0.5rem; }

        .salary-edit-form {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .calculated-net-preview {
          background: var(--primary-50);
          border: 1px solid var(--primary-100);
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .calculated-net-preview span { font-size: 0.8rem; font-weight: 700; color: var(--primary-700); }
        .calculated-net-preview h3 { font-size: 1.4rem; font-weight: 800; color: var(--primary-700); }
      `}</style>
    </div>
  );
};

import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Modal } from '../../components/common/Modal';
import { DollarSign, FileText, Download, Printer, ShieldCheck } from 'lucide-react';

export const EmployeePayrollView = ({ selectedEmployee }) => {
  const { currentUser } = useHRMS();
  const emp = selectedEmployee || currentUser;
  const [selectedPayslipMonth, setSelectedPayslipMonth] = useState(null);

  const salary = emp?.salary || { basic: 40000, hra: 16000, allowances: 10000, deductions: 4000, pf: 3200, netSalary: 58800 };

  const history = [
    { month: 'August 2026', status: 'Paid', date: '2026-08-01', ref: 'PAY-2026-08-001' },
    { month: 'July 2026', status: 'Paid', date: '2026-07-01', ref: 'PAY-2026-07-001' },
    { month: 'June 2026', status: 'Paid', date: '2026-06-01', ref: 'PAY-2026-06-001' },
    { month: 'May 2026', status: 'Paid', date: '2026-05-01', ref: 'PAY-2026-05-001' },
  ];

  return (
    <div className="employee-payroll-container">
      {/* Salary Overview Card */}
      <div className="card salary-hero-card">
        <div className="salary-hero-left">
          <span className="hero-sub font-semibold">Monthly Compensation Package</span>
          <h2>₹{salary.netSalary?.toLocaleString()} / month</h2>
          <span className="badge badge-success">Verified Pay Grade</span>
        </div>

        <div className="salary-hero-breakdown">
          <div className="mini-box">
            <span>Basic Pay</span>
            <strong>₹{salary.basic?.toLocaleString()}</strong>
          </div>
          <div className="mini-box">
            <span>Allowances</span>
            <strong>₹{(salary.hra + salary.allowances)?.toLocaleString()}</strong>
          </div>
          <div className="mini-box">
            <span>Total Deductions</span>
            <strong className="text-danger">-₹{(salary.pf + salary.deductions)?.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      {/* Salary Slips History Table */}
      <div className="card margin-top">
        <h3 className="card-title">Salary Slips & Payout Logs</h3>
        <p className="card-subtitle">Read-only payroll statements for {emp.name}</p>

        <div className="table-container margin-top-sm">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pay Period</th>
                <th>Reference ID</th>
                <th>Payout Date</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, idx) => (
                <tr key={idx}>
                  <td><strong>{item.month}</strong></td>
                  <td><code className="ref-code">{item.ref}</code></td>
                  <td>{item.date}</td>
                  <td><strong>₹{salary.netSalary?.toLocaleString()}</strong></td>
                  <td><span className="badge badge-success">{item.status}</span></td>
                  <td>
                    <button 
                      className="btn btn-sm btn-secondary" 
                      onClick={() => setSelectedPayslipMonth(item.month)}
                    >
                      <FileText size={14} /> View Payslip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payslip View / Print Modal */}
      {selectedPayslipMonth && (
        <Modal 
          isOpen={!!selectedPayslipMonth} 
          onClose={() => setSelectedPayslipMonth(null)} 
          title={`Official Salary Slip - ${selectedPayslipMonth}`}
          maxWidth="680px"
        >
          <div className="payslip-modal-content">
            <div className="payslip-header-brand">
              <div className="logo-box">D</div>
              <div>
                <h2>Dayflow HRMS Technologies Ltd.</h2>
                <p>123 Tech Park Road, Sector 5, Tech City</p>
              </div>
            </div>

            <div className="payslip-divider"></div>

            <div className="payslip-meta-grid">
              <div>
                <span>Employee Name:</span>
                <strong>{emp.name}</strong>
              </div>
              <div>
                <span>Employee ID:</span>
                <strong>{emp.id}</strong>
              </div>
              <div>
                <span>Department:</span>
                <strong>{emp.department}</strong>
              </div>
              <div>
                <span>Designation:</span>
                <strong>{emp.jobTitle}</strong>
              </div>
              <div>
                <span>Pay Period:</span>
                <strong>{selectedPayslipMonth}</strong>
              </div>
              <div>
                <span>Bank Payout Ref:</span>
                <strong>PAY-2026-AUG-8891</strong>
              </div>
            </div>

            <div className="table-container margin-top">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Earnings</th>
                    <th>Amount (₹)</th>
                    <th>Deductions</th>
                    <th>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Basic Salary</td>
                    <td>₹{salary.basic?.toLocaleString()}</td>
                    <td>Provident Fund (PF)</td>
                    <td>₹{salary.pf?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>House Rent Allowance (HRA)</td>
                    <td>₹{salary.hra?.toLocaleString()}</td>
                    <td>Professional Tax</td>
                    <td>₹{salary.deductions?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Special Allowances</td>
                    <td>₹{salary.allowances?.toLocaleString()}</td>
                    <td>Other Deductions</td>
                    <td>₹0</td>
                  </tr>
                  <tr className="payslip-total-row">
                    <td><strong>Gross Earnings</strong></td>
                    <td><strong>₹{(salary.basic + salary.hra + salary.allowances)?.toLocaleString()}</strong></td>
                    <td><strong>Total Deductions</strong></td>
                    <td><strong>₹{(salary.pf + salary.deductions)?.toLocaleString()}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="payslip-net-box">
              <span>NET SALARY PAYABLE:</span>
              <h3>₹{salary.netSalary?.toLocaleString()}</h3>
            </div>

            <div className="modal-footer-actions">
              <button className="btn btn-secondary" onClick={() => window.print()}>
                <Printer size={16} /> Print Payslip
              </button>
              <button className="btn btn-primary" onClick={() => alert('Salary slip PDF downloaded successfully.')}>
                <Download size={16} /> Download PDF
              </button>
            </div>
          </div>
        </Modal>
      )}

      <style>{`
        .salary-hero-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2rem;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          color: white;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .salary-hero-left .hero-sub {
          font-size: 0.85rem;
          color: #a5b4fc;
        }

        .salary-hero-left h2 {
          font-size: 2.2rem;
          font-weight: 800;
          color: white;
          margin: 0.2rem 0 0.5rem 0;
        }

        .salary-hero-breakdown {
          display: flex;
          gap: 1rem;
        }

        .mini-box {
          background: rgba(255, 255, 255, 0.08);
          padding: 0.85rem 1.1rem;
          border-radius: var(--radius-sm);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .mini-box span {
          display: block;
          font-size: 0.725rem;
          color: #c7d2fe;
        }

        .mini-box strong {
          display: block;
          font-size: 1rem;
          color: white;
          margin-top: 0.2rem;
        }

        .margin-top { margin-top: 1.5rem; }
        .margin-top-sm { margin-top: 1rem; }
        .ref-code { font-size: 0.8rem; background: #f1f5f9; padding: 0.15rem 0.4rem; border-radius: 4px; }

        .payslip-header-brand {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .payslip-header-brand .logo-box {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: var(--primary-600);
          color: white;
          font-weight: 800;
          font-size: 1.4rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .payslip-divider {
          height: 1px;
          background: var(--border-color);
          margin: 1.25rem 0;
        }

        .payslip-meta-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          background: #f8fafc;
          padding: 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.825rem;
        }

        .payslip-meta-grid span { display: block; color: var(--text-muted); }
        .payslip-meta-grid strong { display: block; color: var(--text-primary); margin-top: 0.1rem; }

        .payslip-total-row td {
          background: #f1f5f9;
        }

        .payslip-net-box {
          margin-top: 1.25rem;
          background: var(--primary-50);
          border: 1px solid var(--primary-100);
          padding: 1rem;
          border-radius: var(--radius-sm);
          text-align: right;
        }

        .payslip-net-box span { font-size: 0.75rem; font-weight: 700; color: var(--primary-700); }
        .payslip-net-box h3 { font-size: 1.6rem; font-weight: 800; color: var(--primary-700); }
      `}</style>
    </div>
  );
};

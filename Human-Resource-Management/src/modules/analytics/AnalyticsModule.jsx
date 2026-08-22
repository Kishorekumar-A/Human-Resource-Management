import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { MetricCard } from '../../components/common/MetricCard';
import { 
  BarChart3, PieChart, TrendingUp, Mail, Bell, 
  Download, FileSpreadsheet, CheckCircle2, Zap 
} from 'lucide-react';

export const AnalyticsModule = () => {
  const { employees, attendance, leaves } = useHRMS();

  return (
    <div className="analytics-module-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics & Reports Dashboard</h1>
          <p className="page-subtitle">Workforce metrics, attendance distribution, leave trends & automated alert configs</p>
        </div>

        <div className="header-actions-row">
          <button className="btn btn-secondary" onClick={() => alert('Exporting full HR report (PDF)...')}>
            <Download size={16} /> Export PDF Report
          </button>
          <button className="btn btn-primary" onClick={() => alert('Exporting raw data to Excel (CSV)...')}>
            <FileSpreadsheet size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid-4">
        <MetricCard 
          title="Overall Attendance Rate"
          value="94.2%"
          subtitle="Avg monthly shift completion"
          icon={TrendingUp}
          trend="+1.8%"
          trendColor="success"
        />

        <MetricCard 
          title="Leave Utilization"
          value="18%"
          subtitle="Of annual allocated paid leaves used"
          icon={PieChart}
          trend="Optimal"
          trendColor="info"
        />

        <MetricCard 
          title="Active Notifications"
          value="12 Alerts"
          subtitle="Email & system alerts sent this week"
          icon={Bell}
          trend="Live"
          trendColor="success"
        />

        <MetricCard 
          title="Avg Hours Per Employee"
          value="8.7 hrs/day"
          subtitle="Work hours tracked via punch clock"
          icon={BarChart3}
          trend="Healthy"
          trendColor="success"
        />
      </div>

      {/* Visual Analytics Representation */}
      <div className="grid-2 margin-top">
        <div className="card">
          <h3 className="card-title">Department Headcount & Cost Distribution</h3>
          <p className="card-subtitle">Breakdown of employees per department</p>

          <div className="analytics-chart-placeholder">
            <div className="chart-bar-item">
              <div className="bar-label">
                <span>Engineering (2)</span>
                <strong>₹1,44,340 / mo</strong>
              </div>
              <div className="bar-track">
                <div className="bar-fill bg-indigo" style={{ width: '60%' }}></div>
              </div>
            </div>

            <div className="chart-bar-item">
              <div className="bar-label">
                <span>Human Resources (1)</span>
                <strong>₹66,900 / mo</strong>
              </div>
              <div className="bar-track">
                <div className="bar-fill bg-emerald" style={{ width: '35%' }}></div>
              </div>
            </div>

            <div className="chart-bar-item">
              <div className="bar-label">
                <span>Product Design (1)</span>
                <strong>₹58,800 / mo</strong>
              </div>
              <div className="bar-track">
                <div className="bar-fill bg-amber" style={{ width: '30%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Notification & Email Dispatcher Settings</h3>
          <p className="card-subtitle">Automated alert configuration (Future Enhancement)</p>

          <div className="alerts-config-list margin-top-sm">
            <div className="config-toggle-item">
              <div>
                <strong>Daily Clock-In Reminder Emails</strong>
                <p>Send notification to employees who have not punched in by 09:30 AM.</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>

            <div className="config-toggle-item">
              <div>
                <strong>Leave Approval Alert to HR</strong>
                <p>Instant push notification when an employee submits a new time-off request.</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>

            <div className="config-toggle-item">
              <div>
                <strong>Monthly Salary Slip Dispatch</strong>
                <p>Automatically email PDF salary slips to employees on 1st of every month.</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .margin-top { margin-top: 1.5rem; }
        .margin-top-sm { margin-top: 1rem; }

        .analytics-chart-placeholder {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-top: 1.25rem;
        }

        .chart-bar-item {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .bar-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
        }

        .bar-track {
          height: 12px;
          background: #f1f5f9;
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
        }

        .alerts-config-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .config-toggle-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem;
          background: #f8fafc;
          border-radius: var(--radius-sm);
          gap: 1rem;
        }

        .config-toggle-item strong { display: block; font-size: 0.85rem; }
        .config-toggle-item p { font-size: 0.775rem; color: var(--text-secondary); margin-top: 0.15rem; }

        /* Toggle switch */
        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
          flex-shrink: 0;
        }
        .toggle-switch input { opacity: 0; width: 0; height: 0; }
        .slider {
          position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
          background-color: #cbd5e1; transition: .3s; border-radius: 24px;
        }
        .slider:before {
          position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px;
          background-color: white; transition: .3s; border-radius: 50%;
        }
        input:checked + .slider { background-color: var(--primary-600); }
        input:checked + .slider:before { transform: translateX(20px); }
      `}</style>
    </div>
  );
};

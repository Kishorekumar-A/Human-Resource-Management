import React from 'react';

export const MetricCard = ({ title, value, subtitle, icon: Icon, trend, trendColor = 'success', onClick }) => {
  return (
    <div className={`card metric-card ${onClick ? 'clickable' : ''}`} onClick={onClick}>
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        {Icon && (
          <div className="metric-icon-wrap">
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="metric-body">
        <h3 className="metric-value">{value}</h3>
        {trend && (
          <span className={`metric-trend trend-${trendColor}`}>
            {trend}
          </span>
        )}
      </div>

      {subtitle && <div className="metric-footer">{subtitle}</div>}

      <style>{`
        .metric-card {
          position: relative;
          overflow: hidden;
        }

        .metric-card.clickable {
          cursor: pointer;
        }

        .metric-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }

        .metric-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .metric-icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--primary-50);
          color: var(--primary-600);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .metric-body {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }

        .metric-value {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }

        .metric-trend {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
        }

        .trend-success { background: var(--success-bg); color: var(--success); }
        .trend-warning { background: var(--warning-bg); color: var(--warning); }
        .trend-danger { background: var(--danger-bg); color: var(--danger); }
        .trend-info { background: var(--info-bg); color: var(--info); }

        .metric-footer {
          margin-top: 0.6rem;
          font-size: 0.775rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

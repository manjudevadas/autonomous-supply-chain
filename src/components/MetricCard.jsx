import React from 'react';
import './MetricCard.css';

const MetricCard = ({ title, value, trend, icon: Icon, colorClass }) => {
  return (
    <div className="glass-card metric-card">
      <div className="flex-between">
        <h3 className="heading-sm">{title}</h3>
        <div className={`metric-icon flex-center ${colorClass}`}>
          {Icon && <Icon size={20} />}
        </div>
      </div>
      <div className="metric-body">
        <div className="metric-value">{value}</div>
        {trend && (
          <div className={`metric-trend ${trend.positive ? 'positive' : 'negative'}`}>
            {trend.positive ? '↑' : '↓'} {trend.value} vs last month
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;

import React from 'react';
import { useParams } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, DollarSign, Package, Percent, Clock, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import './PlmDashboard.css';

const aristaData = {
  sales: {
    title: 'Sales (Agent: Ron)',
    kpis: [
      { label: 'YTD Bookings (SFDC)', value: '$5.2B', trend: '+14%', sub: 'Target: $7.0B FY26 Revenue' },
      { label: 'Q3 Pipeline', value: '$2.8B', trend: '+5%', sub: 'DCS-7050X & 800G Data Center' },
      { label: 'Win Rate', value: '68%', trend: '+2%', sub: 'Enterprise Campus sector' },
      { label: '7800R Router Sales', value: '$1.4B', trend: 'Stable', sub: 'Carrier core segment' },
    ],
    chartType: 'area',
    chartData: [
      { name: 'Q1', revenue: 1.5, target: 1.6 },
      { name: 'Q2', revenue: 1.8, target: 1.7 },
      { name: 'Q3', revenue: 1.9, target: 1.8 },
      { name: 'Q4 (Proj)', revenue: 0, target: 1.9 },
    ],
    chartTitle: 'Quarterly Revenue Progression ($ Billions)'
  },
  plan: {
    title: 'Planning (Agent: Cassie)',
    kpis: [
      { label: 'S&OP Forecast Match', value: '96%', trend: '+2%', sub: 'Correlated to $7B demand plan' },
      { label: 'DCS-7060X Consensus', value: '38,000 U', trend: 'Matched', sub: 'Supply aligns with SFDC' },
      { label: 'CloudVision Attach', value: '84%', trend: '+4%', sub: 'High margin software tier' },
      { label: 'Capacity Utilization', value: '92%', trend: 'Warning', sub: 'SAP showing peak limits' },
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Oct', demand: 12000, supply: 12200 },
      { name: 'Nov', demand: 14500, supply: 14000 },
      { name: 'Dec', demand: 18000, supply: 17500 },
      { name: 'Jan(Proj)', demand: 13000, supply: 13500 },
    ],
    chartTitle: '7050X Demand vs Supply Output (Units)'
  },
  source: {
    title: 'Sourcing (Agent: Sam)',
    kpis: [
      { label: 'Optics Lead Time', value: '14 Days', trend: '-2 Days', sub: 'Global supplier average' },
      { label: 'Critical Shortages', value: '2 SKUs', trend: 'Critical', sub: 'Affecting AI networking line' },
      { label: 'Supplier Defect Rate', value: '0.04%', trend: 'Stable', sub: 'Community Data aggregated' },
      { label: 'YTD Procurement', value: '$2.4B', trend: '-4%', sub: 'Optimized spend vs $7B rev' },
    ],
    chartType: 'area',
    chartData: [
      { name: 'Week 1', leadTime: 18 },
      { name: 'Week 2', leadTime: 16 },
      { name: 'Week 3', leadTime: 15 },
      { name: 'Week 4', leadTime: 14 },
    ],
    chartTitle: 'Average Optics Lead Time (Days)'
  },
  make: {
    title: 'Make / Production (Agent: Bob)',
    kpis: [
      { label: 'Yield Rate (7050X)', value: '98.8%', trend: '+0.3%', sub: 'SAP Manufacturing floor' },
      { label: 'Throughput', value: '1.2K U/Day', trend: 'On Track', sub: 'Hitting $7B SLA equivalent targets' },
      { label: 'WIP Inventory', value: '$340M', trend: '-10%', sub: 'Decreased cycle times' },
      { label: 'OEE (Effectiveness)', value: '89%', trend: '+1%', sub: 'Exceeding industry benchmark' },
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Q1', target: 95, actual: 96.5 },
      { name: 'Q2', target: 96, actual: 97.2 },
      { name: 'Q3', target: 97, actual: 98.8 },
      { name: 'Q4', target: 98, actual: 98.5 },
    ],
    chartTitle: 'Production Yield Rates vs Targets (%)'
  },
  deliver: {
    title: 'Deliver (Agent: Leo)',
    kpis: [
      { label: 'On-Time In-Full', value: '96.5%', trend: '+1.5%', sub: 'Netsuite Logistics tracking' },
      { label: 'YTD Freight Cost', value: '$210M', trend: '-8%', sub: 'Optimized routing executed' },
      { label: 'AI Switch Backlog', value: '45 Orders', trend: 'Resolving', sub: 'Priority expedited' },
      { label: 'Carrier Scorecard', value: '4.8/5.0', trend: 'Stable', sub: 'Community Partner data' },
    ],
    chartType: 'area',
    chartData: [
      { name: 'Sep', otif: 92 },
      { name: 'Oct', otif: 94 },
      { name: 'Nov', otif: 95.5 },
      { name: 'Dec', otif: 96.5 },
    ],
    chartTitle: 'On-Time In-Full (OTIF) Delivery Metric (%)'
  },
  return: {
    title: 'Return (Agent: Rachel)',
    kpis: [
      { label: 'RMA Rate', value: '1.2%', trend: 'Stable', sub: 'Below 2% threshold' },
      { label: 'Avg Time to Reship', value: '3.4 Days', trend: '-0.5 Days', sub: 'Improved turnaround' },
      { label: 'YTD Scrap Mitig.', value: '$18M', trend: '+15%', sub: 'Refurbished CloudVision nodes' },
      { label: 'Customer RMA Sat.', value: '94%', trend: '+4%', sub: 'Post-return survey (SFDC)' },
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Q1', rmaCost: 4.2 },
      { name: 'Q2', rmaCost: 3.8 },
      { name: 'Q3', rmaCost: 3.5 },
      { name: 'Q4', rmaCost: 2.9 },
    ],
    chartTitle: 'RMA Operations Cost ($ Millions)'
  },
  finance: {
    title: 'Finance (Agent: Alex)',
    kpis: [
      { label: 'Global Gross Margin', value: '64.8%', trend: '+0.6%', sub: 'Netsuite Financials' },
      { label: 'FY26 Runway Revenue', value: '$7.0B', trend: 'On Track', sub: 'AI Networking driving $3B' },
      { label: 'Opex Ratio', value: '27.5%', trend: '-1.5%', sub: 'Operating expenses shrinking' },
      { label: 'Days Sales Out (DSO)', value: '42 Days', trend: '-3 Days', sub: 'Faster collections realized' },
    ],
    chartType: 'area',
    chartData: [
      { name: 'Q1', margin: 62.5 },
      { name: 'Q2', margin: 63.8 },
      { name: 'Q3', margin: 64.6 },
      { name: 'Q4 (Proj)', margin: 65.2 },
    ],
    chartTitle: 'Non-GAAP Gross Margin Expansion (%)'
  },
  csco: {
    title: 'Chief Supply Chain Officer (CSCO)',
    isExec: true,
    kpis: [
      { label: 'Global Inventory Value', value: '$1.4B', icon: DollarSign, sub: 'SAP ERP (Optimized for $7B Vol)' },
      { label: 'OTIF Delivery', value: '96.5%', icon: Package, sub: 'Netsuite Logistics' },
      { label: 'Supply Lead Time Var.', value: '1.8 Days', icon: Clock, sub: 'Supplier Network' },
      { label: 'YTD Global Freight', value: '$210M', icon: DollarSign, sub: 'Logistics spend' },
      { label: 'Production Yield', value: '98.8%', icon: Percent, sub: 'SAP Manufacturing' },
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Q1', inventory: 1.2, freight: 0.05 },
      { name: 'Q2', inventory: 1.3, freight: 0.055 },
      { name: 'Q3', inventory: 1.4, freight: 0.048 },
      { name: 'Q4', inventory: 1.35, freight: 0.052 },
    ],
    chartTitle: 'Global Inventory vs Freight Impact ($ Billions)'
  },
  'vp-sales': {
    title: 'VP of Sales',
    isExec: true,
    kpis: [
      { label: 'YTD Total Bookings', value: '$5.2B', icon: DollarSign, sub: 'Path to $7.0B Target' },
      { label: 'Global Win Rate', value: '68%', icon: Percent, sub: 'Vs. Direct Competitors' },
      { label: 'Average Deal Size', value: '$4.5M', icon: DollarSign, sub: 'AI Spine/Leaf Clusters' },
      { label: 'Sales Cycle Time', value: '98 Days', icon: Clock, sub: 'Lead to Close' },
      { label: 'Pipeline Conversion', value: '42%', icon: Percent, sub: 'Stage 3 to Close' },
    ],
    chartType: 'area',
    chartData: [
      { name: 'M1', bookings: 0.4 },
      { name: 'M2', bookings: 0.5 },
      { name: 'M3', bookings: 0.6 },
      { name: 'M4', bookings: 0.7 },
      { name: 'M5', bookings: 0.8 },
      { name: 'M6', bookings: 0.9 },
      { name: 'M7', bookings: 0.75 },
      { name: 'M8', bookings: 0.65 },
      { name: 'M9', bookings: 0.95 },
    ],
    chartTitle: 'Monthly Bookings Velocity ($ Billions)'
  },
  cfo: {
    title: 'Chief Financial Officer (CFO)',
    isExec: true,
    kpis: [
      { label: 'FY26 Projected Rev.', value: '$7.05B', icon: TrendingUp, sub: 'Driven by 800G AI workloads' },
      { label: 'Non-GAAP Gross Margin', value: '64.8%', icon: Percent, sub: 'Netsuite Financials' },
      { label: 'Working Capital', value: '$3.4B', icon: DollarSign, sub: 'Healthy liquidity ratio' },
      { label: 'Days Sales Out (DSO)', value: '42 Days', icon: Clock, sub: 'Receivables turning over' },
      { label: 'YTD OpEx', value: '$1.4B', icon: AlertTriangle, sub: 'Tightly controlled (20% rev)' },
    ],
    chartType: 'area',
    chartData: [
      { name: 'Q1', revenue: 1.5, opex: 0.35 },
      { name: 'Q2', revenue: 1.8, opex: 0.38 },
      { name: 'Q3', revenue: 1.9, opex: 0.34 },
      { name: 'Q4', revenue: 1.85, opex: 0.33 },
    ],
    chartTitle: 'Revenue vs Operating Expenses ($ Billions)'
  }
};

const PlmDashboard = ({ type }) => {
  const { stageId, roleId } = useParams();
  const id = type === 'plm' ? stageId : roleId;
  const dashboardData = aristaData[id];

  if (!dashboardData) return <div className="p-lg text-danger">Invalid routing path.</div>;

  return (
    <div className="plm-dashboard">
      <div className="module-header fade-in flex-between">
        <div>
          <h1 className="module-title text-gradient-alt flex-row gap-sm">
            {dashboardData.isExec ? <LayoutDashboard size={28} /> : <TrendingUp size={28} />}
            {dashboardData.title}
          </h1>
          <p className="module-desc">Real-time KPI aggregation from SAP S4, SFDC, and Netsuite.</p>
        </div>
      </div>

      <div className="kpi-grid slide-up mt-lg">
        {dashboardData.kpis.map((kpi, index) => {
          const IconInfo = kpi.icon || TrendingUp;
          const isNegative = typeof kpi.trend === 'string' && kpi.trend.includes('-');
          const trendColor = isNegative && !dashboardData.isExec ? 'text-danger' : 'text-success';

          return (
            <div key={index} className="kpi-card glass-panel p-md">
              <div className="flex-between mb-sm text-secondary">
                <span className="kpi-label">{kpi.label}</span>
                {!dashboardData.isExec ? (
                  <span className={`kpi-trend ${kpi.trend === 'Critical' || kpi.trend === 'Warning' ? 'text-warning' : trendColor}`}>
                    {kpi.trend}
                  </span>
                ) : (
                  <IconInfo size={20} className="text-secondary opacity-50" />
                )}
              </div>
              <div className="kpi-value text-gradient">{kpi.value}</div>
              <div className="kpi-subsubtitle mt-sm text-xs text-secondary opacity-70">
                {kpi.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Data Chart Section */}
      <div className="glass-card slide-up mt-xl p-lg" style={{ animationDelay: '0.2s', height: '350px' }}>
        <h3 className="heading-sm mb-md">{dashboardData.chartTitle}</h3>
        <ResponsiveContainer width="100%" height="85%">
          {dashboardData.chartType === 'area' ? (
            <AreaChart data={dashboardData.chartData}>
              <defs>
                <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorAlt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="name" stroke="#8892b0" fill="#8892b0" tickSize={0} tickMargin={10} />
              <YAxis stroke="#8892b0" fill="#8892b0" tickSize={0} tickMargin={10} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', borderRadius: '8px' }} itemStyle={{ color: 'var(--text-primary)' }} />
              <Legend verticalAlign="top" height={36}/>
              {Object.keys(dashboardData.chartData[0]).filter(k => k !== 'name').map((key, i) => (
                <Area key={key} type="monotone" dataKey={key} stroke={i === 0 ? "#3b82f6" : "#a855f7"} fillOpacity={1} fill={`url(#color${i === 0 ? 'Primary' : 'Alt'})`} />
              ))}
            </AreaChart>
          ) : (
            <BarChart data={dashboardData.chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="name" stroke="#8892b0" fill="#8892b0" tickSize={0} tickMargin={10} />
              <YAxis stroke="#8892b0" fill="#8892b0" tickSize={0} tickMargin={10} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', borderRadius: '8px' }} itemStyle={{ color: 'var(--text-primary)' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
              <Legend verticalAlign="top" height={36}/>
              {Object.keys(dashboardData.chartData[0]).filter(k => k !== 'name').map((key, i) => (
                <Bar key={key} dataKey={key} fill={i === 0 ? "#3b82f6" : "#10b981"} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PlmDashboard;

import React from 'react';
import { DollarSign, Percent, Package, Wallet } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import MetricCard from '../../components/MetricCard';
import './SalesHub.css';

const performanceData = [
  { name: 'Jan', bookings: 4000, margin: 2400 },
  { name: 'Feb', bookings: 3000, margin: 1398 },
  { name: 'Mar', bookings: 5000, margin: 3800 },
  { name: 'Apr', bookings: 6780, margin: 4908 },
  { name: 'May', bookings: 4890, margin: 3800 },
  { name: 'Jun', bookings: 8390, margin: 5800 },
];

const SalesHub = () => {
  return (
    <div className="sales-hub">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient">Sales & Bookings</h1>
        <p className="module-desc">CX Sense module powered by Pi.Decision. View your real-time performance against forecast, track commission splits, and identify margin trends.</p>
      </div>

      <div className="grid grid-cols-4 slide-up">
        <MetricCard title="Total Bookings" value="$84.2M" trend={{positive: true, value: '12%'}} icon={DollarSign} colorClass="blue" />
        <MetricCard title="Current Backlog" value="$12.4M" trend={{positive: false, value: '2.4%'}} icon={Package} colorClass="orange" />
        <MetricCard title="Avg Margin" value="62.8%" trend={{positive: true, value: '0.8%'}} icon={Percent} colorClass="green" />
        <MetricCard title="Commissions (Proj)" value="$1.2M" trend={{positive: true, value: '15%'}} icon={Wallet} colorClass="purple" />
      </div>

      <div className="charts-grid grid grid-cols-2 mt-lg slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="glass-card p-lg">
          <h3 className="heading-sm mb-md">Bookings vs Target (H1)</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="bookings" stroke="var(--accent-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorBookings)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-lg">
          <h3 className="heading-sm mb-md">Margin Trend Analysis</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="margin" stroke="var(--accent-success)" strokeWidth={3} dot={{ r: 4, fill: 'var(--bg-secondary)', strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesHub;

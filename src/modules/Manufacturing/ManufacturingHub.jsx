import React from 'react';
import { Factory, AlertTriangle, Layers, TrendingUp } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import MetricCard from '../../components/MetricCard';
import '../Sales/SalesHub.css'; // Reuse utility classes

const inventoryData = [
  { name: 'Switches', onHand: 4000, demand: 5400 },
  { name: 'Routers', onHand: 3000, demand: 2800 },
  { name: 'Optics', onHand: 8000, demand: 9800 },
  { name: 'Cables', onHand: 2780, demand: 3908 },
  { name: 'Line Cards', onHand: 1890, demand: 4800 },
];

const ManufacturingHub = () => {
  return (
    <div className="manufacturing-hub">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient">Manufacturing & Inventory</h1>
        <p className="module-desc">SCM Krystal module tracking Production Commits, Allocations, Inventory Levels (OHI/TOS), and predictive shortage modeling.</p>
      </div>

      <div className="grid grid-cols-4 slide-up">
        <MetricCard title="Inventory Valuation" value="$142.5M" trend={{positive: true, value: '4.2%'}} icon={Layers} colorClass="purple" />
        <MetricCard title="Projected Shortages" value="14 SKUs" trend={{positive: false, value: '3 SKUs'}} icon={AlertTriangle} colorClass="danger" />
        <MetricCard title="Production Output" value="84% Yield" trend={{positive: true, value: '2%'}} icon={Factory} colorClass="blue" />
        <MetricCard title="Demand Fulfillment" value="92.1%" trend={{positive: true, value: '1.5%'}} icon={TrendingUp} colorClass="green" />
      </div>

      <div className="charts-grid grid grid-cols-1 mt-lg slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="glass-card p-lg">
          <div className="flex-between mb-md">
            <h3 className="heading-sm">Supply vs Demand by Product Category</h3>
            <span className="badge badge-warning">Shortage Warning on Optics</span>
          </div>
          <div className="chart-container" style={{ height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventoryData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="onHand" name="On Hand Inventory (OHI)" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="demand" name="Demand Plan" fill="var(--accent-warning)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManufacturingHub;

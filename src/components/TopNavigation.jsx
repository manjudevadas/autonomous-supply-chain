import React from 'react';
import { NavLink } from 'react-router-dom';
import { Target, Factory, Truck, ArchiveRestore, Calculator, LayoutDashboard, LineChart } from 'lucide-react';
import './TopNavigation.css';

const TopNavigation = () => {
  const plmMstages = [
    { id: 'sales', label: 'Sales', icon: LineChart },
    { id: 'plan', label: 'Plan', icon: Target },
    { id: 'source', label: 'Source', icon: Target },
    { id: 'make', label: 'Make', icon: Factory },
    { id: 'deliver', label: 'Deliver', icon: Truck },
    { id: 'return', label: 'Return', icon: ArchiveRestore },
    { id: 'finance', label: 'Finance', icon: Calculator },
  ];

  const execRoles = [
    { id: 'csco', label: 'Chief Supply Chain Officer' },
    { id: 'vp-sales', label: 'VP of Sales' },
    { id: 'cfo', label: 'Chief Financial Officer' }
  ];

  return (
    <header className="top-navigation glass-panel flex-row">
      <div className="top-brand flex-row gap-sm">
        <h1 className="text-gradient">PI Agent</h1>
      </div>
      
      <nav className="plm-tabs flex-row">
        {plmMstages.map(stage => (
          <NavLink key={stage.id} to={`/plm/${stage.id}`} className={({isActive}) => `plm-tab ${isActive ? 'active' : ''}`}>
            <stage.icon size={16} className="plm-icon" />
            <span>{stage.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="top-actions flex-row gap-lg">
        <div className="exec-buttons flex-row gap-sm">
          {execRoles.map(role => (
            <NavLink key={role.id} to={`/exec/${role.id}`} className={({isActive}) => `btn btn-ghost btn-xs ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={14} /> <span className="hide-mobile">{role.label}</span>
            </NavLink>
          ))}
        </div>
        <div className="badge badge-success" style={{whiteSpace:'nowrap'}}>
          <span className="dot pulse"></span>
          Master Ledger Active
        </div>
      </div>
    </header>
  );
};

export default TopNavigation;

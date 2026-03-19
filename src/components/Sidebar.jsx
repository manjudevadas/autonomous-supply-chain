import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Building2, 
  LineChart, 
  MessageSquare, 
  Database,
  Box,
  BrainCircuit,
  Settings,
  Workflow
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const primaryLinks = [
    { 
      path: '/sales/cx-sense', 
      icon: LineChart, 
      label: 'Sales & Bookings', 
      tag: 'CX Sense' 
    },
    { 
      path: '/manufacturing/scm-krystal', 
      icon: Building2, 
      label: 'Manufacturing', 
      tag: 'SCM Krystal' 
    },
    { 
      path: '/agent/pi-agent', 
      icon: MessageSquare, 
      label: 'Pi Agent', 
      tag: 'LLM Query' 
    },
  ];

  const secondaryLinks = [
    { path: '/semantic/digital-twin', icon: BrainCircuit, label: 'Pi.Semantic', tag: 'Digital Twin' },
    { path: '#', icon: Database, label: 'Pi.Unify', tag: 'Master Ledger' },
    { path: '#', icon: Workflow, label: 'Pi.Decision', tag: 'System Logic' }
  ];

  return (
    <aside className="sidebar flex-col">
      <div className="sidebar-header flex-row gap-md">
        <div className="logo-icon flex-center">
          <Box className="text-gradient" size={24} />
        </div>
        <div className="logo-text">
          <h2>ARISTA</h2>
          <span className="subtitle">Planning in a Box</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <h4 className="heading-sm">Business Hubs</h4>
          <ul>
            {primaryLinks.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
                  <link.icon size={18} className="nav-icon" />
                  <span className="nav-label">{link.label}</span>
                  <span className="nav-tag">{link.tag}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-group">
          <h4 className="heading-sm">Platform Foundation</h4>
          <ul>
            {secondaryLinks.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
                  <link.icon size={18} className="nav-icon" />
                  <span className="nav-label">{link.label}</span>
                  {link.tag && <span className="nav-tag">{link.tag}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-link btn-ghost">
          <Settings size={18} className="nav-icon" />
          <span className="nav-label">Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

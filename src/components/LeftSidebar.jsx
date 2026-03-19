import React from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Network, Database, ShieldCheck, Box } from 'lucide-react';
import './LeftSidebar.css';

const LeftSidebar = () => {
  const menuItems = [
    { path: '/decision', label: 'Pi Decision', icon: Layers },
    { path: '/semantic', label: 'Pi Semantic', icon: Network },
    { path: '/unify', label: 'Pi Unified', icon: Database },
    { path: '/shield', label: 'Pi Shield', icon: ShieldCheck },
  ];

  return (
    <aside className="left-sidebar glass-panel">
      <div className="branding flex-row gap-sm">
        <Box className="text-gradient" size={24} />
        <h2 className="heading-sm">PI Agent</h2>
      </div>
      <nav className="nav-menu">
        {menuItems.map(item => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} className="nav-icon" />
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default LeftSidebar;

import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, Link2, BrainCircuit, ShieldAlert, Factory } from 'lucide-react';
import './SideNav.css';

const navItems = [
  { path: '/dashboard', label: 'S&OP Dashboard', icon: LayoutDashboard },
  { path: '/pi-unify', label: 'Pi Unify', icon: Database },
  { path: '/pi-semantic', label: 'Pi Semantic', icon: Link2 },
  { path: '/pi-decision', label: 'Pi Decision', icon: BrainCircuit },
  { path: '/pi-make', label: 'Pi Make', icon: Factory },
  { path: '/pi-shield', label: 'Pi Shield', icon: ShieldAlert },
];

const SideNav = () => {
  return (
    <aside className="side-nav glass-panel">
      <nav className="nav-menu">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={20} className="nav-icon" />
            <span className="nav-label">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default SideNav;

import { Bell, Search, User } from 'lucide-react';
import './TopNav.css';

const TopNav = () => {
  return (
    <header className="top-nav glass-panel">
      <div className="nav-left">
        <div className="brand-logos">
          <span className="brand-alfagres">Alfagres</span>
          <span className="brand-divider">|</span>
          <span className="brand-pluto7 text-gradient-accent">Pluto7 Pi Platform</span>
        </div>
      </div>
      
      <div className="nav-right">
        <div className="search-bar glass-card">
          <Search size={18} className="text-muted" />
          <input type="text" placeholder="Ask Pi Agent..." />
        </div>
        
        <div className="nav-actions">
          <button className="icon-btn">
            <Bell size={20} />
            <span className="notification-badge"></span>
          </button>
          
          <div className="user-profile glass-card">
            <div className="avatar">
              <User size={18} />
            </div>
            <div className="user-info">
              <span className="user-name">Camilo Bonilla</span>
              <span className="user-role">SVP Supply Chain</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;

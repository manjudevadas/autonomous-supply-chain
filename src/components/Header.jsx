import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header glass-panel flex-between">
      <div className="header-search flex-row">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          placeholder="Query Pi.Agent across Sales, Manufacturing, or Inventory..." 
          className="search-input"
        />
        <div className="search-shortcut">⌘K</div>
      </div>
      
      <div className="header-actions flex-row gap-lg">
        <div className="status-indicators flex-row gap-sm">
          <span className="badge badge-success">
            <span className="dot pulse"></span>
            SAP S4 Sync Active
          </span>
          <span className="badge badge-info">
            <span className="dot pulse"></span>
            SFDC Connected
          </span>
        </div>

        <div className="header-divider"></div>

        <button className="btn-icon">
          <Bell size={18} />
        </button>
        <button className="user-profile flex-row gap-sm">
          <div className="avatar flex-center">
            <User size={16} />
          </div>
          <div className="user-info flex-col">
            <span className="user-name">Luke Colero</span>
            <span className="user-role">Area Vice President</span>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;

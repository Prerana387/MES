import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onRefresh, isConnected, connectionError }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">⚙️</span>
        MES System
      </div>

      <div className="navbar-menu">
        <button
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <span className="nav-icon">📊</span>
          Dashboard
        </button>
        <button
          className={`nav-item ${activeTab === 'machines' ? 'active' : ''}`}
          onClick={() => setActiveTab('machines')}
        >
          <span className="nav-icon">⚙️</span>
          Machines
        </button>
        <button
          className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          <span className="nav-icon">📈</span>
          Reports
        </button>
        <button
          className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <span className="nav-icon">⚙️</span>
          Settings
        </button>
      </div>

      <div className="navbar-actions">
        {/* Live connection indicator */}
        <div
          className={`nav-connection-indicator ${isConnected ? 'live' : 'offline'}`}
          title={connectionError || (isConnected ? 'Real-time connected' : 'Disconnected')}
        >
          <span className="nav-conn-dot" />
          {isConnected ? 'LIVE' : 'OFFLINE'}
        </div>

        <button className="icon-btn notification-btn" title="Notifications">
          🔔
          <span className="notification-badge">3</span>
        </button>
        <div className="user-profile">
          <div className="avatar">AD</div>
          <span className="user-name">Admin</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

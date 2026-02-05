import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <div className="brand-icon">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <rect width="32" height="32" rx="8" fill="url(#gradient)" />
                            <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            <defs>
                                <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                                    <stop offset="0%" stopColor="#2563eb" />
                                    <stop offset="100%" stopColor="#3b82f6" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <h1 className="brand-title">MES Dashboard</h1>
                </div>

                <div className="navbar-menu">
                    <a href="#" className="nav-link active">Dashboard</a>
                    <a href="#" className="nav-link">Analytics</a>
                    <a href="#" className="nav-link">Reports</a>
                    <a href="#" className="nav-link">Settings</a>
                </div>

                <div className="navbar-actions">
                    <button className="icon-btn" title="Notifications">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                        </svg>
                        <span className="notification-badge">3</span>
                    </button>

                    <div className="user-profile">
                        <div className="user-avatar">
                            <span>AD</span>
                        </div>
                        <span className="user-name">Admin</span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

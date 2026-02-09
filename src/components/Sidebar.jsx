import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>Dashboard</h2>
            </div>
            <nav className="sidebar-nav">
                <a href="#" className="nav-item active">
                    <span>🏠</span> Overview
                </a>
                <a href="#" className="nav-item">
                    <span>⚙️</span> Machines
                </a>
                <a href="#" className="nav-item">
                    <span>📊</span> Reports
                </a>
                <a href="#" className="nav-item">
                    <span>🔧</span> Settings
                </a>
            </nav>
        </aside>
    );
};
export default Sidebar;

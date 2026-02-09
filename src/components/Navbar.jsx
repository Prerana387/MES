import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">MES System</div>
      <div className="navbar-actions">
        <button className="icon-btn">🔔</button>
        <div className="user-profile">
          <div className="avatar">AD</div>
          <span>Admin</span>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;

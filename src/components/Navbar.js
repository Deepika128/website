import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="logo">SkillNova</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/register" className="btn-nav-register">Register</Link>
        <Link to="/login" className="btn-nav-login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;

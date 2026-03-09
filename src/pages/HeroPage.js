import React from 'react';
import { Link } from 'react-router-dom';

function HeroPage() {
  return (
    <div className="hero-page">
      <div className="hero-content">
        <h1 className="hero-title">
          Upgrade Your Skills with <span>SkillNova</span>
        </h1>
        <p className="hero-description">
          SkillNova helps students learn modern technologies and improve their career opportunities through guided learning and mentorship.
        </p>
        <div className="hero-buttons">
          <Link to="/register" className="btn-primary">Register</Link>
          <Link to="/login" className="btn-secondary">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default HeroPage;

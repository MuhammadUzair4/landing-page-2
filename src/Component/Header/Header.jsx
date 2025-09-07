import React from 'react';
import './header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">E-<span className="blue">sheba</span></div>
      <nav className="nav">
        <a href="/">Home</a>
        <a href="/">About</a>
        <a href="/">Application</a>
        <a href="/">History</a>
      </nav>
      <div className="auth-buttons">
        <button className="login-btn">Log in</button>
        <button className="signup-btn">Sign up</button>
      </div>
    </header>
  );
};

export default Header;

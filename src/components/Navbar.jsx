import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
        <a href="#home" className="nav-logo">
            <img src="/logo.png.png" alt="Planto Logo" className="logo-img" />
            <span className="logo-text">Planto.</span>
        </a>

        <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li>
                <a href="#plants-type">
                    Plants Type <span className="dropdown-arrow"></span>
                </a>
            </li>
            <li><a href="#more">More</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-actions">
            <button className="action-icon" aria-label="Search">
                <div className="icon-search"></div>
            </button>
            
            <button className="action-icon" aria-label="Cart">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
            </button>
            
            <button className="action-icon" aria-label="Menu">
                <div className="icon-menu">
                    <div className="menu-bar"></div>
                    <div className="menu-bar"></div>
                </div>
            </button>
        </div>
    </nav>
  );
}

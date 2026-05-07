import React, { useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

function FinanceLogo() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <span className="logo-monogram">PF</span>
      <svg viewBox="0 0 68 68" className="logo-chart" focusable="false">
        <path d="M14 44 L26 34 L36 39 L52 22" />
        <circle cx="52" cy="22" r="3.8" />
      </svg>
    </span>
  );
}

export default function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-brand">
        <FinanceLogo />
        <div>
          <strong>Personal Finance</strong>
          <span>Budget Tracker</span>
        </div>
      </div>

      <nav className={`nav-links ${isOpen ? "open" : ""}`}>
        <a href="#dashboard">Dashboard</a>
        <a href="#transactions">Transactions</a>
        <a href="#budget">Budget</a>
        <a href="#analytics">Analytics</a>
      </nav>

      <div className="nav-actions">
        <button className="icon-button" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
        <button
          className="icon-button mobile-menu-button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}

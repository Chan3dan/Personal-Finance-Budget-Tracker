import React, { useState } from "react";
import { FiCreditCard, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

export default function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-brand">
        <span className="logo-mark">
          <FiCreditCard />
        </span>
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

import { useState } from 'react';
import {
  ChevronDown,
  ArrowRight,
  Moon,
  Sun,
  Menu,
  X
} from 'lucide-react';

import '../styles/navbar.css';

function Navbar({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="#home" className="navbar-logo">
          <span className="logo-heart">♥</span>
          <span>PDF</span>
        </a>

        {/* Navigation links */}
        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>

          <a
            href="#home"
            className="nav-link active-link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#tools"
            className="nav-link tools-link"
            onClick={() => setMenuOpen(false)}
          >
            All Tools
            <ChevronDown size={16} />
          </a>

          <a
            href="#about"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>

          <a
            href="#faq"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>

        </nav>

        {/* Right actions */}
        <div className="navbar-actions">

          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>

          <a href="#upload" className="get-started-btn">
            Get Started
            <ArrowRight size={17} />
          </a>

        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
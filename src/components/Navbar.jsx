import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';
import logo from '../assets/gotolawgroup_logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    
    // Prevent body scroll when menu is open
    if (!isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  };

  // Smooth scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on link click
  const handleLinkClick = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('menu-open');
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo - LEFT SIDE (All Devices) */}
          <a href="#home" className="logo-link">
            <div className="logo">
              <img src={logo} alt="Goto Law Group" />
              <div className="logo-text">
                <span className="logo-title">Goto Law Group</span>
                <span className="logo-subtitle">Legal Excellence</span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="nav desktop-nav">
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#contact" className="nav-link">Contact</a>
            <a href="#privacy" className="nav-link">Privacy Policy</a>
          </nav>

          {/* Mobile Menu Toggle - RIGHT SIDE */}
          <button 
            className="mobile-menu-btn" 
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation - SLIDES FROM LEFT (60% WIDTH) */}
      <div className={`mobile-nav-wrapper ${isMenuOpen ? 'active' : ''}`}>
        <nav className="mobile-nav">
          {/* Mobile Menu Header */}
          <div className="mobile-nav-header">
            <img src={logo} alt="Goto Law Group" />
            <div className="mobile-nav-branding">
              <span className="mobile-brand-title">Goto Law Group</span>
              <span className="mobile-brand-subtitle">Legal Excellence</span>
            </div>
          </div>

          {/* Mobile Links */}
          <div className="mobile-nav-links">
            <a href="#home" onClick={handleLinkClick}>
              <span>Home</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#about" onClick={handleLinkClick}>
              <span>About Us</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#services" onClick={handleLinkClick}>
              <span>Services</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#contact" onClick={handleLinkClick}>
              <span>Contact</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#privacy" onClick={handleLinkClick}>
              <span>Privacy Policy</span>
              <span className="nav-arrow">→</span>
            </a>
          </div>
        </nav>
      </div>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div className="mobile-overlay" onClick={toggleMenu}></div>
      )}
    </header>
  );
};

export default Navbar;

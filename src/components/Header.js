import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import GlassNav from './GlassNav';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Easter egg removed: keep only double-click login/logout

  const handleLogoDoubleClick = async () => {
    const user = auth.currentUser;
    if (user) {
      try {
        await signOut(auth);
      } catch (_) {
        // Ignore sign-out error for UX simplicity
      }
    } else {
      navigate('/login');
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section - Back on the Left */}
        <div className="logo">
          <Link to="/home" onClick={closeMobileMenu}>
            <img src="/logo.png" alt="Google Genesis Club" className="logo-image" onDoubleClick={handleLogoDoubleClick} />
          </Link>
        </div>

        {/* Desktop Navigation (Hidden on mobile) */}
        <div className="desktop-nav">
          <GlassNav />
        </div>

        {/* Mobile Hamburger Menu - Back on the Right */}
        <button
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Navigation Overlay */}
        <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={closeMobileMenu}>
          <div className="mobile-nav" onClick={(e) => e.stopPropagation()}>
            <GlassNav onItemClick={closeMobileMenu} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

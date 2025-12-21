import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';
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

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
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

  const handleLogoDoubleClick = async () => {
    const user = auth.currentUser;
    if (user) {
      try {
        await signOut(auth);
      } catch (_) {
        // Ignore
      }
    } else {
      navigate('/login');
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo">
          <Link to="/home" onClick={closeMobileMenu}>
            <img src="/logo.png" alt="Google Genesis Club" className="logo-image" onDoubleClick={handleLogoDoubleClick} />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="desktop-nav">
          <GlassNav />
        </div>

        {/* Premium Hamburger Menu */}
        <button
          className={`hamburger-premium ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <div className="hamburger-box">
            <span className="hamburger-inner top"></span>
            <span className="hamburger-inner bottom"></span>
          </div>
        </button>

        {/* Premium Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mobile-nav-backdrop"
                onClick={closeMobileMenu}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="mobile-drawer"
              >
                <div className="drawer-header">
                  <div className="drawer-logo">
                    <img src="/logo.png" alt="Logo" />
                    <span>GGC</span>
                  </div>
                </div>
                <div className="drawer-content">
                  <GlassNav onItemClick={closeMobileMenu} />
                </div>
                <div className="drawer-footer">
                  <p>© 2024 Google Genesis Club</p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;

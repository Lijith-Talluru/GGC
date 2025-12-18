import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { useApp } from '../context/AppContext';
import './GlassNav.css';

const GlassNav = ({ onItemClick }) => {
  const location = useLocation();
  const { t } = useApp();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isTeamDropdownOpen, setIsTeamDropdownOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsub();
  }, []);

  const navItems = [
    { path: '/home', label: t('home') },
    { path: '/about', label: t('about') },
    { path: '/events', label: t('events') },
    {
      path: '/team',
      label: t('team'),
      hasDropdown: true,
      dropdownItems: [
        { path: '/team/core', label: 'Core Team' },
        { path: '/team/tech', label: 'Tech Team' },
        { path: '/team/non-tech', label: 'Non-Tech Team' },
        { path: '/team/advisors', label: 'Advisors' }
      ]
    },
    { path: '/gallery', label: t('gallery') },
    { path: '/contact', label: t('contact') },
    ...(isLoggedIn
      ? [
        { path: '/profile', label: 'Profile' },
        { path: '/settings', label: t('settings') }
      ]
      : [{ path: '/login', label: t('login') }]
    )
  ];

  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick();
    }
  };

  const handleTeamMouseEnter = () => {
    if (window.innerWidth > 768) {
      setIsTeamDropdownOpen(true);
    }
  };

  const handleTeamMouseLeave = () => {
    if (window.innerWidth > 768) {
      setIsTeamDropdownOpen(false);
    }
  };

  const handleTeamClick = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsTeamDropdownOpen(!isTeamDropdownOpen);
  };

  const handleDropdownItemClick = () => {
    setIsTeamDropdownOpen(false);
    if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <nav className="glass-nav">
      <div className="glass-nav-container">
        {navItems.map((item) => (
          <div key={item.path} className="nav-item-wrapper">
            {item.hasDropdown ? (
              <div
                className="dropdown-container"
                onMouseEnter={handleTeamMouseEnter}
                onMouseLeave={handleTeamMouseLeave}
              >
                <div
                  className={`glass-nav-item ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleTeamClick();
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {item.label}
                  <span className="dropdown-arrow">▼</span>
                </div>
                <div className={`dropdown-menu ${isTeamDropdownOpen ? 'open' : ''}`}>
                  {item.dropdownItems.map((dropdownItem) => (
                    <Link
                      key={dropdownItem.path}
                      to={dropdownItem.path}
                      className={`dropdown-item ${location.pathname === dropdownItem.path ? 'active' : ''}`}
                      onClick={handleDropdownItemClick}
                    >
                      {dropdownItem.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                to={item.path}
                className={`glass-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={handleItemClick}
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
};

export default GlassNav;

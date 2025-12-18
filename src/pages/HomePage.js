import React from 'react';
import { useApp } from '../context/AppContext';
import './HomePage.css';

const HomePage = () => {
  const { t } = useApp();

  const handleAboutClick = (e) => {
    e.preventDefault();
    window.location.href = '/about';
  };

  const handleEventsClick = (e) => {
    e.preventDefault();
    window.location.href = '/events';
  };

  return (
    <div
      className="home-page"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/home-bg.png?v=2), url(${process.env.PUBLIC_URL}/google-wallpaper.jpg)`
      }}
    >
      <div className="home-cta">
        <div className="home-cta-inner">
          <h1 className="home-title">Google Genesis Club</h1>
          <p className="home-sub">{t('welcomeMessage')}</p>
          <div className="home-actions">
            <button className="cta-btn primary" onClick={handleAboutClick}>{t('aboutUs')}</button>
            <button className="cta-btn secondary" onClick={handleEventsClick}>{t('events')}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

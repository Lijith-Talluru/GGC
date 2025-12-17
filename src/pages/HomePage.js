import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  const handleAboutClick = (e) => {
    e.preventDefault();
    console.log('About button clicked, navigating to /about');
    window.location.href = '/about';
  };

  const handleEventsClick = (e) => {
    e.preventDefault();
    console.log('Events button clicked, navigating to /events');
    window.location.href = '/events';
  };
  return (
    <div
      className="home-page"
      style={{
        // Try custom home-bg.png first (with cache-busting), fallback to existing google-wallpaper.jpg
        backgroundImage: `url(${process.env.PUBLIC_URL}/home-bg.png?v=2), url(${process.env.PUBLIC_URL}/google-wallpaper.jpg)`
      }}
    >
      <div className="home-cta">
        <div className="home-cta-inner">
          <h1 className="home-title">Google Genesis Club</h1>
          <p className="home-sub">Build. Learn. Launch. Together.</p>
          <div className="home-actions">
            <button className="cta-btn primary" onClick={handleAboutClick}>About Us</button>
            <button className="cta-btn secondary" onClick={handleEventsClick}>Events</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

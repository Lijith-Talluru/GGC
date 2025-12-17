import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showTitlePrompt, setShowTitlePrompt] = useState(false);
  const [userTitle, setUserTitle] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Check if we have a stored title for this user
        const storedTitle = localStorage.getItem(`ggc-title-${currentUser.uid}`);
        if (storedTitle) {
          setUserTitle(storedTitle);
        } else {
          // If no title, prompt for it
          setShowTitlePrompt(true);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleTitleSelection = (title) => {
    setUserTitle(title);
    if (user) {
      localStorage.setItem(`ggc-title-${user.uid}`, title);
    }
    setShowTitlePrompt(false);
  };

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

  const getWelcomeMessage = () => {
    if (user && userTitle) {
      const name = user.displayName ? user.displayName.split(' ')[0] : 'Member';
      return `Welcome to Google Genesis Club, ${userTitle} ${name}`;
    }
    return 'Google Genesis Club';
  };

  return (
    <div
      className="home-page"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/home-bg.png?v=2), url(${process.env.PUBLIC_URL}/google-wallpaper.jpg)`
      }}
    >
      {showTitlePrompt && (
        <div className="title-prompt-overlay">
          <div className="title-prompt-card">
            <h2>Welcome! 👋</h2>
            <p>How should we address you?</p>
            <div className="title-options">
              <button onClick={() => handleTitleSelection('Mr.')}>👨 Mr.</button>
              <button onClick={() => handleTitleSelection('Ms.')}>👩 Ms.</button>
              <button onClick={() => handleTitleSelection('Mrs.')}>👩‍🦱 Mrs.</button>
              <button onClick={() => handleTitleSelection('Mx.')}>🧑 Mx.</button>
            </div>
          </div>
        </div>
      )}

      <div className="home-cta">
        <div className="home-cta-inner">
          <h1 className="home-title">{getWelcomeMessage()}</h1>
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

import React from 'react';
import About from '../components/About';
import './AboutPage.css';

const AboutPage = () => {
  console.log('AboutPage component is rendering');
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Google Genesis Club</h1>
          <p>Discover our mission, vision, and the values that drive us forward</p>
        </div>
      </div>
      <About />
    </div>
  );
};

export default AboutPage;

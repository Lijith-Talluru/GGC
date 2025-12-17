import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <h2>About Google Genesis Club</h2>
          <p className="about-intro">
            We are a vibrant community of tech enthusiasts, innovators, and future leaders 
            passionate about Google technologies and their impact on the world.
          </p>
          
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚀</div>
              <h3>Innovation</h3>
              <p>Fostering creativity and breakthrough thinking in technology</p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">🤝</div>
              <h3>Community</h3>
              <p>Building connections and collaborative relationships</p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">📚</div>
              <h3>Learning</h3>
              <p>Continuous education and skill development opportunities</p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">🌟</div>
              <h3>Excellence</h3>
              <p>Striving for the highest standards in everything we do</p>
            </div>
          </div>
          
          <div className="mission">
            <h3>Our Mission</h3>
            <p>
              To empower students and professionals with Google technologies, 
              create meaningful connections, and drive innovation that makes a positive impact on society.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

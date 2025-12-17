import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Google Genesis Club</h3>
            <p>
              Empowering the next generation of tech innovators and entrepreneurs 
              through Google technologies and community building.
            </p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">📘</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">🐦</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">📷</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">💼</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/team">Team</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="https://cloud.google.com" target="_blank" rel="noopener noreferrer">Google Cloud</a></li>
              <li><a href="https://developer.android.com" target="_blank" rel="noopener noreferrer">Android Development</a></li>
              <li><a href="https://ai.google" target="_blank" rel="noopener noreferrer">AI/ML Resources</a></li>
              <li><a href="https://developers.google.com/web" target="_blank" rel="noopener noreferrer">Web Development</a></li>
              <li><a href="https://careers.google.com" target="_blank" rel="noopener noreferrer">Career Opportunities</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-item">
              <span className="icon">📧</span>
              <span>info@googlegenesisclub.com</span>
            </div>
            <div className="contact-item">
              <span className="icon">📱</span>
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="contact-item">
              <span className="icon">📍</span>
              <span>Tech Campus, Innovation Building</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; 2024 Google Genesis Club. All rights reserved.</p>
            <div className="footer-links">
              <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
              <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
              <a href="/conduct" target="_blank" rel="noopener noreferrer">Code of Conduct</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

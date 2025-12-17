import React from 'react';
import Contact from '../components/Contact';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us - we'd love to hear from you!</p>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;

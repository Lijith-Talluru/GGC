import React from 'react';
import './SimpleLogoLoop.css';

const SimpleLogoLoop = ({ logos, className = '', showHeading = false }) => {
  return (
    <div className={`simple-logo-loop-container ${className}`}>
      {showHeading && (
        <div className="tech-stack-heading">
          <h3>Tech Stacks We Teach</h3>
        </div>
      )}
      
      <div className="simple-logo-loop">
        <div className="simple-logo-track" style={{ width: 'max-content' }}>
          {/* First set of logos */}
          <div className="simple-logo-set">
            {logos.map((logo, index) => (
              <div key={`set1-${index}`} className="simple-logo-item">
                {logo.href ? (
                  <a
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={logo.title}
                  >
                    <div className="logo-icon">{logo.node}</div>
                    <div className="logo-name">{logo.title}</div>
                  </a>
                ) : (
                  <span title={logo.title}>
                    <div className="logo-icon">{logo.node}</div>
                    <div className="logo-name">{logo.title}</div>
                  </span>
                )}
              </div>
            ))}
          </div>
          
          {/* Duplicate set for seamless loop */}
          <div className="simple-logo-set">
            {logos.map((logo, index) => (
              <div key={`set2-${index}`} className="simple-logo-item">
                {logo.href ? (
                  <a
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={logo.title}
                  >
                    <div className="logo-icon">{logo.node}</div>
                    <div className="logo-name">{logo.title}</div>
                  </a>
                ) : (
                  <span title={logo.title}>
                    <div className="logo-icon">{logo.node}</div>
                    <div className="logo-name">{logo.title}</div>
                  </span>
                )}
              </div>
            ))}
          </div>
          {/* Third set to avoid end gap on wide screens */}
          <div className="simple-logo-set">
            {logos.map((logo, index) => (
              <div key={`set3-${index}`} className="simple-logo-item">
                {logo.href ? (
                  <a
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={logo.title}
                  >
                    <div className="logo-icon">{logo.node}</div>
                    <div className="logo-name">{logo.title}</div>
                  </a>
                ) : (
                  <span title={logo.title}>
                    <div className="logo-icon">{logo.node}</div>
                    <div className="logo-name">{logo.title}</div>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Fade effects */}
        <div className="simple-fade-left"></div>
        <div className="simple-fade-right"></div>
      </div>
    </div>
  );
};

export default SimpleLogoLoop;

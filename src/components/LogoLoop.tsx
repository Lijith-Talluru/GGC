import React from 'react';
import './LogoLoop.css';

export type LogoItem = {
  node: React.ReactNode;
  href?: string;
  title?: string;
  ariaLabel?: string;
};

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const LogoLoop: React.FC<LogoLoopProps> = ({
  logos,
  pauseOnHover = true,
  fadeOut = true,
  ariaLabel = 'Google tools logos',
  className = '',
  style
}) => {
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (pauseOnHover) {
      const track = e.currentTarget.querySelector('.logo-loop-track') as HTMLElement;
      if (track) {
        track.classList.add('paused');
      }
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (pauseOnHover) {
      const track = e.currentTarget.querySelector('.logo-loop-track') as HTMLElement;
      if (track) {
        track.classList.remove('paused');
      }
    }
  };

  const renderLogos = (keyPrefix: string) => (
    <ul className="logo-loop-list" key={keyPrefix}>
      {logos.map((logo, index) => (
        <li key={`${keyPrefix}-${index}`} className="logo-loop-item">
          {logo.href ? (
            <a
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              title={logo.title}
              aria-label={logo.ariaLabel || logo.title}
            >
              {logo.node}
            </a>
          ) : (
            <span title={logo.title} aria-label={logo.ariaLabel || logo.title}>
              {logo.node}
            </span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`logo-loop-container ${className}`}
      style={style}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {fadeOut && (
        <>
          <div className="logo-loop-fade-left" aria-hidden="true" />
          <div className="logo-loop-fade-right" aria-hidden="true" />
        </>
      )}
      
      <div className="logo-loop-track">
        {renderLogos('set1')}
        {renderLogos('set2')}
        {renderLogos('set3')}
      </div>
    </div>
  );
};

LogoLoop.displayName = 'LogoLoop';

export default LogoLoop;

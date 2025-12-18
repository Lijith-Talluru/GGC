import React from 'react';
import { useApp } from '../context/AppContext';
import HeroScrollVideo from '../components/ui/scroll-animated-video';
import './HomePage.css';

const HomePage = () => {
  const { t } = useApp();

  return (
    <div className="home-page-v2">
      <HeroScrollVideo
        title="Google Genesis Club"
        subtitle="Innovation & Excellence"
        meta="Season 2025"
        credits={
          <>
            <p>Empowered by</p>
            <p>Google Technologies</p>
          </>
        }
        media="https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-loop-animation-14030-large.mp4"
        overlay={{
          caption: "MISSION • 2025",
          heading: "Redefining the Future",
          paragraphs: [
            "We are a community of passionate developers, designers, and innovators.",
            "Join us in building solutions that matter and master technologies that shape the world.",
          ],
          extra: (
            <div className="home-actions-v2">
              <button className="cta-btn primary" onClick={() => window.location.href = '/events'}>
                View Events
              </button>
              <button className="cta-btn secondary" onClick={() => window.location.href = '/about'}>
                Learn More
              </button>
            </div>
          ),
        }}
        scrollHeightVh={300}
      />

      {/* Additional sections can go here */}
      <section className="home-extra-content">
        <div className="container">
          <h2>Ready to Ignite?</h2>
          <p>Join the Genesis Club and be part of the most active tech community on campus.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

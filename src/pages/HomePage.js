import React from 'react';
import HeroScrollVideo from '../components/ui/scroll-animated-video';
import './HomePage.css';

const HomePage = () => {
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
        media="/scroll-video.mp4?v=1"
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
          <div className="reference-section" style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4285F4' }}>Reference</h3>
            <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
              This section serves as a reference point after the video animation.
              Here you can find additional details, useful links, or contact information relevant to the Genesis Club's activities.
            </p>
          </div>

          <h2>Ready to Ignite?</h2>
          <p>Join the Genesis Club and be part of the most active tech community on campus.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

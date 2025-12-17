import React, { Suspense, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import WelcomePage from './pages/WelcomePage';

// Lazy-load route pages to reduce initial bundle and speed up dev server
const HomePage = React.lazy(() => import('./pages/HomePage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage'));
const EventsPage = React.lazy(() => import('./pages/EventsPage'));
const TeamPage = React.lazy(() => import('./pages/TeamPage'));
const TeamMemberPage = React.lazy(() => import('./pages/TeamMemberPage'));
const AdvisorsDetailPage = React.lazy(() => import('./pages/AdvisorsDetailPage'));
const CoreTeamDetailPage = React.lazy(() => import('./pages/CoreTeamDetailPage'));
const TechTeamDetailPage = React.lazy(() => import('./pages/TechTeamDetailPage'));
const NonTechTeamDetailPage = React.lazy(() => import('./pages/NonTechTeamDetailPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const GalleryPage = React.lazy(() => import('./pages/GalleryPage'));
const LoginPage = React.lazy(() => import('./pages/LoginPage'));

function App() {


  // Update CSS variable with scroll progress for dynamic scrollbar coloring
  useEffect(() => {
    const updateScrollVar = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      document.documentElement.style.setProperty('--scrollP', `${Math.round(pct * 100)}%`);
    };
    updateScrollVar();
    window.addEventListener('scroll', updateScrollVar, { passive: true });
    window.addEventListener('resize', updateScrollVar);
    return () => {
      window.removeEventListener('scroll', updateScrollVar);
      window.removeEventListener('resize', updateScrollVar);
    };
  }, []);



  return (
    <Router>
      <Suspense fallback={<div className="route-fallback" />}>
        <Routes>
          {/* Show WelcomePage at root, it will navigate to /home when done */}
          <Route path="/" element={<WelcomePage />} />

          {/* Keep explicit /welcome path as well */}
          <Route path="/welcome" element={<WelcomePage />} />

          {/* Login page with minimal layout */}
          <Route path="/login" element={<LoginPage />} />

          {/* All other pages with header/footer layout */}
          <Route path="/home" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <HomePage />
                </main>

                <Footer />
              </div>
            </div>
          } />

          <Route path="/about" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <AboutPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/events" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <EventsPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/team" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <TeamPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/team/advisors" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <AdvisorsDetailPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/team/core" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <CoreTeamDetailPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/team/tech" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <TechTeamDetailPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/team/non-tech" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <NonTechTeamDetailPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/team/:memberSlug" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <TeamMemberPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/gallery" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <GalleryPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          <Route path="/contact" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <ContactPage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />

          {/* Fallback route */}
          <Route path="*" element={
            <div className="App">
              <div className="app-content">
                <Header />
                <main className="main-content">
                  <HomePage />
                </main>
                <button
                  className="easter-egg-hotspot"
                  aria-label="Easter Egg Hotspot"
                  title=" "
                  onClick={playChime}
                />
                <Footer />
              </div>
            </div>
          } />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
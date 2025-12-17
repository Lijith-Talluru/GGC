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
  const audioCtxRef = useRef(null);
  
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

  const ensureAudioContext = () => {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new Ctx();
    }
    return audioCtxRef.current;
  };

  const playChime = () => {
    const ctx = ensureAudioContext();
    const now = ctx.currentTime;

    // Subtle stereo delay for shimmer
    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.18;
    delayR.delayTime.value = 0.26;
    const feedbackL = ctx.createGain();
    const feedbackR = ctx.createGain();
    feedbackL.gain.value = 0.25;
    feedbackR.gain.value = 0.22;
    const merger = ctx.createChannelMerger(2);
    const splitter = ctx.createChannelSplitter(2);

    // Master gain to control overall volume
    const master = ctx.createGain();
    master.gain.value = 0.6;
    master.connect(ctx.destination);

    // Setup delay network
    delayL.connect(feedbackL);
    feedbackL.connect(delayL);
    delayR.connect(feedbackR);
    feedbackR.connect(delayR);
    delayL.connect(merger, 0, 0);
    delayR.connect(merger, 0, 1);
    merger.connect(master);

    // Utility to connect a source to both dry and wet (delays)
    const connectWithDelay = (node) => {
      const dryGain = ctx.createGain();
      dryGain.gain.value = 0.85;
      const wetGainL = ctx.createGain();
      const wetGainR = ctx.createGain();
      wetGainL.gain.value = 0.35;
      wetGainR.gain.value = 0.32;
      node.connect(dryGain);
      dryGain.connect(master);
      node.connect(wetGainL);
      node.connect(wetGainR);
      wetGainL.connect(delayL);
      wetGainR.connect(delayR);
    };

    // Bell-like additive chime
    const partials = [
      { f: 880,   a: 0.8, decay: 1.2 }, // A5
      { f: 1320,  a: 0.5, decay: 0.9 }, // E6 (harmonic)
      { f: 1660,  a: 0.35, decay: 0.75 },
      { f: 2340,  a: 0.22, decay: 0.6 }
    ];
    partials.forEach((p, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(p.f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(p.a, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(gain);
      connectWithDelay(gain);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });

    // Soft shimmer noise
    const noiseDur = 0.35;
    const bufferSize = Math.floor(ctx.sampleRate * noiseDur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * (1 - t) * 0.5;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + noiseDur);
    noiseSrc.connect(noiseGain);
    connectWithDelay(noiseGain);
    noiseSrc.start(now + 0.02);
    noiseSrc.stop(now + 0.02 + noiseDur);
  };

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
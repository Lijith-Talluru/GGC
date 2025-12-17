import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { gsap } from 'gsap';

const Hero = () => {
  const [displayName, setDisplayName] = useState('Guest');
  const [typedName, setTypedName] = useState('');
  const sectionRef = useRef(null);
  const logoRef = useRef(null);
  const welcomeRef = useRef(null);
  const mottoRef = useRef(null);
  const mottoCharsRef = useRef([]);
  const mottoSectionRef = useRef(null);
  const mottoLogoRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        const name = user.displayName || (user.email ? user.email.split('@')[0] : 'Member');
        setDisplayName(name);
      } else {
        setDisplayName('Guest');
      }
    });
    return () => unsub();
  }, []);

  // Typewriter effect for dynamic name
  useEffect(() => {
    if (!displayName) return;
    let i = 0;
    setTypedName('');
    const id = window.setInterval(() => {
      i += 1;
      setTypedName(displayName.slice(0, i));
      if (i >= displayName.length) window.clearInterval(id);
    }, 60);
    return () => window.clearInterval(id);
  }, [displayName]);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const logoEl = logoRef.current;
    const welcomeEl = welcomeRef.current;
    const mottoEl = mottoRef.current;
    const ctaEl = ctaRef.current;
    
    if (!sectionEl || !logoEl || !welcomeEl || !mottoEl) return;

    // Initial animations
    gsap.set([welcomeEl, mottoEl, ctaEl], { opacity: 0, y: 30 });
    
    // Entrance animations
    gsap.timeline()
      .to(welcomeEl, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' })
      .to(mottoEl, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .to(ctaEl, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3');

    // Logo floating animation
    gsap.to(logoEl, {
      y: -10,
      duration: 2,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    const onScroll = () => {
      const rect = sectionEl.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight;
      const progress = Math.min(1, Math.max(0, (viewportH - rect.top) / (viewportH + rect.height)));

      // Logo movement on scroll
      const path = [
        { x: 0, y: 0 },
        { x: 90, y: 140 },
        { x: 190, y: 230 },
        { x: 260, y: 300 }
      ];
      const idx = Math.min(path.length - 2, Math.floor(progress * (path.length - 1)));
      const localT = (progress * (path.length - 1)) - idx;
      const p0 = path[idx];
      const p1 = path[idx + 1];
      const x = gsap.utils.interpolate(p0.x, p1.x, localT);
      const y = gsap.utils.interpolate(p0.y, p1.y, localT);
      gsap.set(logoEl, { xPercent: -50, yPercent: -50, x, y, scale: 0.92 - 0.02 * (1 - progress) });

      // Welcome fade/scale
      const welOpacity = 1 - Math.min(1, progress * 1.2);
      const welScale = 1 - 0.35 * progress;
      const welX = 90 * progress;
      const welY = -36 * progress;
      gsap.set(welcomeEl, { opacity: welOpacity, scale: welScale, x: welX, y: welY });

      // Parallax effects
      gsap.set('.blob.b1', { x: 20 * progress, y: 30 * progress });
      gsap.set('.blob.b2', { x: -20 * progress, y: -40 * progress });
      gsap.set('.blob.b3', { x: -10 * progress, y: 25 * progress });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Motto section reveal
    if (mottoSectionRef.current) {
      gsap.fromTo(mottoSectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: mottoSectionRef.current,
            start: 'top 80%',
            once: true
          }
        }
      );

      if (mottoLogoRef.current) {
        gsap.fromTo(mottoLogoRef.current,
          { opacity: 0, x: 40, scale: 0.9 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: mottoSectionRef.current,
              start: 'top 70%',
              once: true
            }
          }
        );
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      gsap.set([logoEl, welcomeEl, mottoEl, ctaEl], { clearProps: 'all' });
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-parallax" aria-hidden="true">
          <div className="blob b1"></div>
          <div className="blob b2"></div>
          <div className="blob b3"></div>
        </div>
      </div>
      
      <div className="hero-stage">
        <img ref={logoRef} className="hero-logo" src="/logo.png" alt="Google Genesis Club" />
        
        <div className="hero-content">
          <div className="hero-left">
            <h1 ref={welcomeRef} className="hero-welcome">
              Welcome <span className="hero-name">{typedName}</span>
            </h1>
            <h2 ref={mottoRef} className="hero-motto">
              {"Build. Learn. Lead.".split('').map((ch, idx) => (
                <span
                  key={idx}
                  className="hero-motto-char"
                  ref={(el) => (mottoCharsRef.current[idx] = el)}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </h2>
            <p className="hero-description">
              Join our vibrant community of tech enthusiasts, innovators, and future leaders 
              passionate about Google technologies and their impact on the world.
            </p>
            <div ref={ctaRef} className="hero-buttons">
              <Link to="/about" className="btn-primary">
                Learn More
              </Link>
              <Link to="/events" className="btn-secondary">
                View Events
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <section ref={mottoSectionRef} className="hero-motto-section">
        <div className="hero-motto-left">
          <h2 className="hero-motto-title">
            {"Innovation, Passion, Excellence".split('').map((ch, idx) => (
              <span key={idx} className="hero-motto-char">{ch === ' ' ? '\u00A0' : ch}</span>
            ))}
          </h2>
          <p className="hero-motto-sub">We build together. We learn together. We lead together.</p>
        </div>
        <img ref={mottoLogoRef} className="hero-motto-logo" src="/logo.png" alt="GGC" />
      </section>
    </section>
  );
};

export default Hero;

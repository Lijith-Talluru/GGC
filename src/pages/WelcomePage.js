import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import './WelcomePage.css';

const WelcomePage = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [title, setTitle] = useState('');
    const [showPrompt, setShowPrompt] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);
    const canvasRef = useRef(null);

    // Particle Effect
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1;
                this.vy = (Math.random() - 0.5) * 1;
                this.size = Math.random() * 2 + 1;
                this.color = `rgba(66, 133, 244, ${Math.random() * 0.5})`; // Google Blue tint
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < 100; i++) particles.push(new Particle());

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        };
        animate();

        return () => window.removeEventListener('resize', resize);
    }, []);

    // Auth & Title Logic
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const storedTitle = localStorage.getItem(`ggc-title-${currentUser.uid}`);
                if (storedTitle) {
                    setTitle(storedTitle);
                    setShowWelcome(true);
                } else {
                    setShowPrompt(true);
                }
            } else {
                navigate('/login');
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleTitleSelect = (selectedTitle) => {
        if (user) {
            localStorage.setItem(`ggc-title-${user.uid}`, selectedTitle);
            setTitle(selectedTitle);
            setShowPrompt(false);
            setShowWelcome(true);
        }
    };

    const handleEnter = () => {
        navigate('/home');
    };

    const getWelcomeText = () => {
        if (!user) return '';
        const name = user.displayName ? user.displayName.split(' ')[0] : 'Member';
        return `Welcome to Google Genesis Club,\n${title} ${name}`;
    };

    return (
        <div className="welcome-page">
            <canvas ref={canvasRef} className="particles-canvas" />

            <div className="welcome-content">
                {showPrompt && (
                    <div className="title-card fade-in">
                        <h2>Hello! 👋</h2>
                        <p>How should we address you?</p>
                        <div className="title-grid">
                            {['Mr.', 'Ms.', 'Mrs.', 'Mx.'].map(opt => (
                                <button key={opt} onClick={() => handleTitleSelect(opt)}>
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {showWelcome && (
                    <div className="welcome-message fade-in-up">
                        <h1>{getWelcomeText()}</h1>
                        <p className="subtitle">Ready to build the future?</p>
                        <button className="enter-btn" onClick={handleEnter}>
                            Enter Club 🚀
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WelcomePage;

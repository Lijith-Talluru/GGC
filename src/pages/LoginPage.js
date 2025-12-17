import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { SiGithub } from 'react-icons/si';
import { auth, googleProvider, githubProvider } from '../firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Hide global scrollbar for clean full-screen look
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    const handleEmailLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // Determine redirect based on email (optional)
            navigate('/');
        } catch (err) {
            console.error(err);
            setError('Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithPopup(auth, googleProvider);
            navigate('/');
        } catch (err) {
            console.error(err);
            setError('Google sign-in failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGithubLogin = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithPopup(auth, githubProvider);
            navigate('/');
        } catch (err) {
            console.error(err);
            setError('GitHub sign-in failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            {/* Animated Background Orbs */}
            <div className="login-orb orb-1" />
            <div className="login-orb orb-2" />
            <div className="login-orb orb-3" />

            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">🚀</div>
                    <h1 className="login-title">Welcome Back</h1>
                    <p className="login-subtitle">Sign in to continue to Google Genesis Club</p>
                </div>

                {error && (
                    <div className="error-message">
                        <span>⚠️</span> {error}
                    </div>
                )}

                <form onSubmit={handleEmailLogin}>
                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input
                            type="email"
                            className="login-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input
                            type="password"
                            className="login-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="login-btn btn-primary" disabled={loading}>
                        {loading ? <div className="loading-spinner" /> : 'Sign In'}
                    </button>
                </form>

                <div className="divider">
                    <span>Or continue with</span>
                </div>

                <div className="social-login">
                    <button
                        type="button"
                        className="login-btn btn-social"
                        onClick={handleGoogleLogin}
                        disabled={loading}
                    >
                        <FcGoogle size={22} />
                        <span>Sign in with Google</span>
                    </button>

                    <button
                        type="button"
                        className="login-btn btn-social"
                        onClick={handleGithubLogin}
                        disabled={loading}
                    >
                        <SiGithub size={22} />
                        <span>Sign in with GitHub</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

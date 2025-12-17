import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';

import { auth, googleProvider } from '../firebase';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithRedirect,
    getRedirectResult
} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);

    useEffect(() => {
        // Hide global scrollbar for clean full-screen look
        document.body.style.overflow = 'hidden';

        // Check for redirect result on load
        const checkRedirect = async () => {
            try {
                const result = await getRedirectResult(auth);
                if (result) {
                    console.log("Redirect login success:", result);
                    navigate('/');
                }
            } catch (error) {
                console.error("Redirect login error details:", error);
                setError(error.message || 'Google sign-in failed during redirect.');
            }
        };
        checkRedirect();

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [navigate]);

    const handleAuth = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (isSignUp) {
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
            // Navigate to home on success
            navigate('/');
        } catch (err) {
            console.error("Auth error:", err);
            if (isSignUp) {
                setError('Failed to create account. ' + err.message);
            } else {
                setError('Invalid email or password. ' + err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithRedirect(auth, googleProvider);
            // No navigate('/') here, the redirect happens automatically
        } catch (err) {
            console.error("Google login error:", err);
            setError('Google sign-in failed. ' + err.message);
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
                    <h1 className="login-title">
                        {isSignUp ? 'Create Account' : 'Welcome Back'}
                    </h1>
                    <p className="login-subtitle">
                        {isSignUp
                            ? 'Sign up to join the Google Genesis Club'
                            : 'Sign in to continue to Google Genesis Club'}
                    </p>
                </div>

                {error && (
                    <div className="error-message">
                        <span>⚠️</span> {error}
                    </div>
                )}

                <form onSubmit={handleAuth}>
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
                        {loading ? (
                            <div className="loading-spinner" />
                        ) : (
                            isSignUp ? 'Sign Up' : 'Sign In'
                        )}
                    </button>
                </form>

                <div className="auth-toggle-container">
                    <p className="auth-toggle-text">
                        {isSignUp ? "Already have an account?" : "Don't have an account?"}
                        <button
                            className="toggle-link"
                            onClick={() => setIsSignUp(!isSignUp)}
                            type="button"
                        >
                            {isSignUp ? " Sign In" : " Sign Up"}
                        </button>
                    </p>
                </div>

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
                        <span>{isSignUp ? 'Sign up with Google' : 'Sign in with Google'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

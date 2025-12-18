import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { auth, googleProvider } from '../firebase';
import { checkUserOnboarding } from '../utils/authUtils';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup
} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);

    useEffect(() => {
        // Hide global scrollbar for clean full-screen look
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    const calculateStrength = (pass) => {
        let score = 0;
        if (pass.length > 6) score++;
        if (pass.length > 10) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;

        const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
        const colors = ['#ea4335', '#fbbc04', '#34a853', '#4285f4', '#4285f4'];

        return {
            score: (score / 5) * 100,
            label: labels[Math.max(0, score - 1)],
            color: colors[Math.max(0, score - 1)]
        };
    };

    const handlePasswordChange = (e) => {
        const val = e.target.value;
        setPassword(val);
        if (isSignUp) {
            setPasswordStrength(calculateStrength(val));
        }
    };

    const handleAuth = async (e) => {
        e.preventDefault();
        setError('');

        if (isSignUp && password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);
        console.log("Manual auth started:", isSignUp ? "Sign Up" : "Sign In");
        try {
            if (isSignUp) {
                const result = await createUserWithEmailAndPassword(auth, email, password);
                console.log("Sign up successful");
                // Only check onboarding for new sign-ups
                await checkUserOnboarding(result.user, navigate);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
                console.log("Sign in successful. Navigating to welcome.");
                navigate('/welcome');
            }
        } catch (err) {
            console.error("Auth error:", err);
            if (err.code === 'auth/email-already-in-use') {
                setError('This email is already registered. Please sign in instead.');
            } else if (isSignUp) {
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
            await signInWithPopup(auth, googleProvider);
            console.log("Google login successful. Navigating to welcome.");
            navigate('/welcome');
        } catch (err) {
            console.error("Google login error:", err);
            if (err.code === 'auth/popup-closed-by-user') {
                setError("Sign-in cancelled.");
            } else {
                setError('Google sign-in failed. ' + err.message);
            }
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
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
                            onChange={handlePasswordChange}
                            placeholder="••••••••"
                            required
                        />
                        {isSignUp && password && (
                            <div className="strength-container" style={{ marginTop: '8px' }}>
                                <div className="strength-bar-bg" style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                    <div className="strength-bar-fill" style={{ height: '100%', width: `${passwordStrength.score}%`, background: passwordStrength.color, transition: 'all 0.3s' }} />
                                </div>
                                <span style={{ fontSize: '0.75rem', color: passwordStrength.color, marginTop: '4px', display: 'block' }}>
                                    Strength: {passwordStrength.label}
                                </span>
                            </div>
                        )}
                    </div>

                    {isSignUp && (
                        <div className="input-group">
                            <label className="input-label">Confirm Password</label>
                            <input
                                type="password"
                                className="login-input"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    )}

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

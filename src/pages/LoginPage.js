import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { auth, googleProvider } from '../firebase';
import { checkUserOnboarding } from '../utils/authUtils';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    signOut,
    fetchSignInMethodsForEmail
} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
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

    // OTP State
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [generatedOtp, setGeneratedOtp] = useState(null);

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

    const ALLOWED_DOMAIN = 'student.hindustanuniv.ac.in';

    const sendOtp = async (emailToSend) => {
        // Generate 6 digit random code
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(code);

        console.log(`Sending OTP to ${emailToSend}...`);

        try {
            await emailjs.send(
                'service_38ojurw',
                'template_r24ck2f',
                {
                    to_email: emailToSend,
                    email: emailToSend, // Redundant but safer if template uses {{email}}
                    otp: code,
                    message: code
                },
                'bHBUhxZocK2cuKXwZ'
            );
            return true;
        } catch (error) {
            console.error('Email send failed:', error);
            // Fallback for dev/testing if quota limit hit or network error
            alert(`Error sending email: ${error.text || 'Network Error'}. (DEV ONLY fallback: Code is ${code})`);
            return false;
        }
    };

    const verifyAndCreateUser = async () => {
        setLoading(true);
        setError('');

        if (otp !== generatedOtp) {
            setError('Invalid OTP code. Please try again.');
            setLoading(false);
            return;
        }

        try {
            const fullEmail = email.includes('@') ? email : email + '@' + ALLOWED_DOMAIN;
            const result = await createUserWithEmailAndPassword(auth, fullEmail, password);
            console.log("Sign up successful.");

            // We verify the user manually since they passed OTP
            // However, Firebase doesn't let client set emailVerified=true directly for security.
            // But since we verified OTP, we can consider them verified in our app logic or just proceed.
            // For strictness, you'd want a cloud function to set verified=true, 
            // but for this flow, we just let them in.

            await checkUserOnboarding(result.user, navigate);

        } catch (err) {
            console.error("Signup error:", err);
            setError('Failed to create account. ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAuth = async (e) => {
        e.preventDefault();
        setError('');

        const fullEmail = email.includes('@') ? email : email + '@' + ALLOWED_DOMAIN;

        if (isSignUp && otpSent) {
            verifyAndCreateUser();
            return;
        }

        if (isSignUp && password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);
        console.log("Manual auth started:", isSignUp ? "Sign Up" : "Sign In");
        try {
            if (isSignUp) {
                // Check if user already exists before sending OTP
                const methods = await fetchSignInMethodsForEmail(auth, fullEmail);
                if (methods.length > 0) {
                    setError('This email is already registered. Please sign in.');
                    setLoading(false);
                    return;
                }

                // Send OTP
                await sendOtp(fullEmail);
                setOtpSent(true);
                setLoading(false); // Stop loading to let user enter OTP

            } else {
                const result = await signInWithEmailAndPassword(auth, fullEmail, password);

                // For existing users who signed up before OTP, we might want to skip verification check
                // OR we enforce it. For now, let's allow login.
                console.log("Sign in successful. Navigating to welcome.");
                navigate('/welcome');
            }
        } catch (err) {
            console.error("Auth error:", err);
            if (err.code === 'auth/email-already-in-use') {
                setError('This email is already registered. Please sign in instead.');
            } else if (isSignUp) {
                setError('Failed to initiate sign up. ' + err.message);
            } else {
                setError('Invalid credentials or user not found.');
            }
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            if (!user.email.endsWith(ALLOWED_DOMAIN)) {
                await user.delete();
                await signOut(auth);
                setError(`Access restricted to ${ALLOWED_DOMAIN} emails only.`);
                setLoading(false);
                return;
            }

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
                        {isSignUp ? (otpSent ? 'Verify Email' : 'Create Account') : 'Welcome Back'}
                    </h1>
                    <p className="login-subtitle">
                        {isSignUp
                            ? (otpSent ? `Enter the code sent to ${email}@student.hindustanuniv.ac.in` : 'Sign up to join the Google Genesis Club')
                            : 'Sign in to continue to Google Genesis Club'}
                    </p>
                </div>

                {error && (
                    <div className="error-message">
                        <span>⚠️</span> {error}
                    </div>
                )}

                <form onSubmit={handleAuth}>
                    {!otpSent && (
                        <>
                            <div className="input-group">
                                <label className="input-label">Student ID / Email Prefix</label>
                                <div className="email-input-wrapper">
                                    <input
                                        type="text"
                                        className="login-input"
                                        value={email.split('@')[0]}
                                        onChange={(e) => {
                                            const val = e.target.value.split('@')[0];
                                            setEmail(val + '@' + ALLOWED_DOMAIN);
                                        }}
                                        placeholder="23cu0310332"
                                        required
                                        disabled={loading}
                                    />
                                    <span className="domain-suffix">@student.hindustanuniv.ac.in</span>
                                </div>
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
                                    disabled={loading}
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
                        </>
                    )}

                    {isSignUp && !otpSent && (
                        <div className="input-group">
                            <label className="input-label">Confirm Password</label>
                            <input
                                type="password"
                                className="login-input"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                disabled={loading}
                            />
                        </div>
                    )}

                    {isSignUp && otpSent && (
                        <div className="input-group">
                            <label className="input-label">Verification Code (OTP)</label>
                            <input
                                type="text"
                                className="login-input"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="123456"
                                maxLength="6"
                                required
                                style={{ letterSpacing: '8px', textAlign: 'center', fontSize: '1.2rem' }}
                            />
                            <button
                                type="button"
                                className="resend-link"
                                onClick={() => sendOtp(email.includes('@') ? email : email + '@' + ALLOWED_DOMAIN)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#4285f4',
                                    marginTop: '10px',
                                    fontSize: '0.9rem',
                                    cursor: 'pointer',
                                    textDecoration: 'underline'
                                }}
                            >
                                Resend Code
                            </button>
                        </div>
                    )}

                    <button type="submit" className="login-btn btn-primary" disabled={loading}>
                        {loading ? (
                            <div className="loading-spinner" />
                        ) : (
                            isSignUp ? (otpSent ? 'Verify & Create Account' : 'Send Verification Code') : 'Sign In'
                        )}
                    </button>
                </form>

                {!otpSent && (
                    <>
                        <div className="auth-toggle-container">
                            <p className="auth-toggle-text">
                                {isSignUp ? "Already have an account?" : "Don't have an account?"}
                                <button
                                    className="toggle-link"
                                    onClick={() => {
                                        setIsSignUp(!isSignUp);
                                        setOtpSent(false);
                                        setError('');
                                    }}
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
                    </>
                )}

                {otpSent && (
                    <button
                        className="toggle-link"
                        onClick={() => setOtpSent(false)}
                        style={{ display: 'block', margin: '20px auto', fontSize: '0.9rem' }}
                    >
                        ← Back to Sign Up
                    </button>
                )}
            </div>
        </div>
    );
};

export default LoginPage;

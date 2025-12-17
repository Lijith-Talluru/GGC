import React, { useEffect, useState } from 'react';
import { auth, googleProvider, githubProvider } from '../firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';

const LoginPage = () => {
  useEffect(() => {
    // Remove global background and use a light one for auth screens
    document.body.classList.add('no-bg');
    return () => {
      document.body.classList.remove('no-bg');
    };
  }, []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = '/';
    } catch (err) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      window.location.href = '/';
    } catch (err) {
      setError(err.message || 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGithubLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, githubProvider);
      window.location.href = '/';
    } catch (err) {
      setError(err.message || 'GitHub sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <div style={{ maxWidth: 420, margin: '0 auto', background: 'white', borderRadius: 16, padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <h1 style={{ marginBottom: '1rem' }}>Login</h1>
        <p style={{ color: '#555', marginBottom: '1.5rem' }}>Sign in with your email or Google account.</p>

        {error && (
          <div style={{ background: '#ffe5e5', color: '#a40000', padding: '0.75rem 1rem', borderRadius: 8, marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleEmailLogin}>
          <div style={{ marginBottom: '0.75rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" style={{ width: '100%', padding: '0.75rem 0.9rem', borderRadius: 10, border: '1px solid #ddd' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" style={{ width: '100%', padding: '0.75rem 0.9rem', borderRadius: 10, border: '1px solid #ddd' }} />
          </div>
          <button type="submit" disabled={loading} style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: 12, border: 0, background: 'linear-gradient(135deg, #1a73e8, #34a853)', color: 'white', fontWeight: 700, cursor: 'pointer' }}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div style={{ margin: '1rem 0', textAlign: 'center', color: '#888' }}>or</div>

        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <button onClick={handleGoogleLogin} disabled={loading} style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid #ddd', background: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            Continue with Google
          </button>
          <button onClick={handleGithubLogin} disabled={loading} style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid #ddd', background: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            Continue with GitHub
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;



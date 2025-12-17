import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import './ProfilePage.css';

const ProfilePage = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (!currentUser) {
                navigate('/login');
            } else {
                setUser(currentUser);
                const storedTitle = localStorage.getItem(`ggc-title-${currentUser.uid}`) || '';
                setTitle(storedTitle);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleTitleChange = (newTitle) => {
        console.log("Setting title to:", newTitle);
        setTitle(newTitle);
        if (user) {
            localStorage.setItem(`ggc-title-${user.uid}`, newTitle);
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    if (loading) return <div className="profile-loading">Loading...</div>;

    return (
        <div className="profile-page">
            <div className="profile-container">
                <div className="profile-header">
                    <h1>My Profile</h1>
                    <button className="sign-out-btn" onClick={handleSignOut}>Sign Out</button>
                </div>

                <div className="profile-card">
                    <div className="profile-avatar">
                        {user?.photoURL ? (
                            <img src={user.photoURL} alt="Profile" />
                        ) : (
                            <div className="avatar-placeholder">
                                {user?.displayName?.charAt(0) || user?.email?.charAt(0) || '?'}
                            </div>
                        )}
                    </div>

                    <div className="profile-details">
                        <div className="detail-group">
                            <label>Display Name</label>
                            <div className="detail-value">{user?.displayName || 'Not set'}</div>
                        </div>

                        <div className="detail-group">
                            <label>Email</label>
                            <div className="detail-value">{user?.email}</div>
                        </div>

                        <div className="detail-group">
                            <label>Preferred Title</label>
                            <div className="title-selector">
                                {['Mr.', 'Ms.', 'Mrs.', 'Mx.'].map((opt) => (
                                    <div
                                        key={opt}
                                        role="button"
                                        tabIndex={0}
                                        className={`title-btn ${title === opt ? 'active' : ''}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleTitleChange(opt);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                handleTitleChange(opt);
                                            }
                                        }}
                                        style={{ display: 'inline-block', textAlign: 'center', userSelect: 'none' }}
                                    >
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

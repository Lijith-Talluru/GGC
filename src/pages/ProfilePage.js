import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import './ProfilePage.css';

const ProfilePage = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (user) => {
            if (user) {
                try {
                    const userDoc = await getDoc(doc(db, 'users', user.uid));
                    if (userDoc.exists()) {
                        setUserData(userDoc.data());
                    } else {
                        // If user is logged in but has no Firestore data, send to onboarding
                        navigate('/onboarding');
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                navigate('/login');
            }
        });

        return () => unsub();
    }, [navigate]);

    if (loading) {
        return (
            <div className="profile-loading">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-container">
                <div className="profile-header">
                    <div className="profile-avatar">
                        {userData?.profilePic ? (
                            <img src={userData.profilePic} alt={userData.fullName} />
                        ) : (
                            <div className="avatar-placeholder">
                                {userData?.fullName?.charAt(0) || 'U'}
                            </div>
                        )}
                    </div>
                    <div className="profile-info">
                        <h1>{userData?.fullName}</h1>
                        <p className="profile-tagline">{userData?.department} • Year {userData?.year}</p>
                    </div>
                </div>

                <div className="profile-grid">
                    <div className="profile-card">
                        <h3>About Me</h3>
                        <p>{userData?.bio || "No bio added yet."}</p>
                    </div>

                    <div className="profile-card">
                        <h3>Technical Interests</h3>
                        <div className="interests-tags">
                            {userData?.interests ? (
                                userData.interests.split(',').map((interest, index) => (
                                    <span key={index} className="interest-tag">{interest.trim()}</span>
                                ))
                            ) : (
                                <span>No interests listed.</span>
                            )}
                        </div>
                    </div>

                    <div className="profile-card">
                        <h3>Contact Info</h3>
                        <div className="contact-details">
                            <div className="contact-item">
                                <strong>Email:</strong> {userData?.email}
                            </div>
                            <div className="contact-item">
                                <strong>Phone:</strong> {userData?.phone || 'Not provided'}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="profile-actions">
                    <button onClick={() => navigate('/settings')} className="edit-profile-btn">
                        Edit Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

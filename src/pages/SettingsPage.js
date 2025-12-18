import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useApp } from '../context/AppContext';
import {
    MdPerson,
    MdNotifications,
    MdPalette,
    MdSecurity,
    MdLogout
} from 'react-icons/md';
import './SettingsPage.css';

const SettingsPage = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme, language, changeLanguage, t } = useApp();
    const [user, setUser] = useState(null);
    const [userData, setUserData] = useState({
        fullName: '',
        phone: '',
        bio: '',
        interests: '',
        department: '',
        year: ''
    });
    const [activeTab, setActiveTab] = useState('account');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Notification settings (local state for demo)
    const [notifSettings, setNotifSettings] = useState({
        emailNotifications: true,
        pushNotifications: false,
    });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                navigate('/login');
            } else {
                setUser(currentUser);
                try {
                    const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
                    if (userDoc.exists()) {
                        setUserData(userDoc.data());
                    }
                } catch (error) {
                    console.error("Error fetching settings:", error);
                }
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    const handleToggle = (key) => {
        setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = async () => {
        if (!user) return;
        setSaving(true);
        try {
            await updateDoc(doc(db, 'users', user.uid), {
                fullName: userData.fullName,
                phone: userData.phone,
                bio: userData.bio,
                interests: userData.interests,
                department: userData.department,
                year: userData.year
            });
            alert("Settings updated successfully!");
        } catch (error) {
            console.error("Error updating settings:", error);
            alert("Failed to update settings.");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (err) {
            console.error("Logout error:", err);
            alert("Logout failed: " + err.message);
        }
    };

    if (loading) return (
        <div className="settings-loading">
            <div className="loader"></div>
        </div>
    );

    return (
        <div className="settings-page">
            <div className="settings-container">
                <div className="settings-header">
                    <h1>{t('settings')}</h1>
                    <p>{t('managePrefs')}</p>
                </div>

                <div className="settings-grid">
                    <aside className="settings-nav">
                        <button
                            className={`settings-nav-btn ${activeTab === 'account' ? 'active' : ''}`}
                            onClick={() => setActiveTab('account')}
                        >
                            <MdPerson size={20} /> {t('account')}
                        </button>
                        <button
                            className={`settings-nav-btn ${activeTab === 'notifications' ? 'active' : ''}`}
                            onClick={() => setActiveTab('notifications')}
                        >
                            <MdNotifications size={20} /> {t('notifications')}
                        </button>
                        <button
                            className={`settings-nav-btn ${activeTab === 'appearance' ? 'active' : ''}`}
                            onClick={() => setActiveTab('appearance')}
                        >
                            <MdPalette size={20} /> {t('appearance')}
                        </button>
                        <button
                            className={`settings-nav-btn ${activeTab === 'security' ? 'active' : ''}`}
                            onClick={() => setActiveTab('security')}
                        >
                            <MdSecurity size={20} /> {t('security')}
                        </button>

                        <div className="settings-logout-container">
                            <button
                                className="settings-nav-btn logout-btn-sidebar"
                                onClick={handleLogout}
                            >
                                <MdLogout size={20} /> {t('logout')}
                            </button>
                        </div>
                    </aside>

                    <main className="settings-content">
                        {activeTab === 'account' && (
                            <div className="settings-section">
                                <h2>Account Information</h2>
                                <div className="settings-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        className="settings-input"
                                        value={userData.fullName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div className="settings-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="settings-input"
                                        value={userData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Phone number"
                                    />
                                </div>
                                <div className="settings-group">
                                    <label>Department</label>
                                    <input
                                        type="text"
                                        name="department"
                                        className="settings-input"
                                        value={userData.department}
                                        onChange={handleInputChange}
                                        placeholder="Dept"
                                    />
                                </div>
                                <div className="settings-group">
                                    <label>Bio</label>
                                    <textarea
                                        name="bio"
                                        className="settings-input"
                                        value={userData.bio}
                                        onChange={handleInputChange}
                                        placeholder="Tell us about yourself"
                                        rows="3"
                                    />
                                </div>
                                <button
                                    className="save-btn"
                                    onClick={handleSave}
                                    disabled={saving}
                                >
                                    {saving ? 'Saving...' : t('saveChanges')}
                                </button>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="settings-section">
                                <h2>Notification Preferences</h2>
                                <div className="settings-toggle-group">
                                    <div className="toggle-info">
                                        <h3>Email Notifications</h3>
                                        <p>Receive club updates and event reminders via email</p>
                                    </div>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={notifSettings.emailNotifications}
                                            onChange={() => handleToggle('emailNotifications')}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="settings-toggle-group">
                                    <div className="toggle-info">
                                        <h3>Push Notifications</h3>
                                        <p>Get real-time alerts on your device</p>
                                    </div>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={notifSettings.pushNotifications}
                                            onChange={() => handleToggle('pushNotifications')}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>
                        )}

                        {activeTab === 'appearance' && (
                            <div className="settings-section">
                                <h2>Appearance Settings</h2>
                                <div className="settings-toggle-group">
                                    <div className="toggle-info">
                                        <h3>{t('darkMode')}</h3>
                                        <p>Use the dark color palette throughout the app</p>
                                    </div>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={theme === 'dark'}
                                            onChange={toggleTheme}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="settings-group" style={{ marginTop: '20px' }}>
                                    <label>{t('language')}</label>
                                    <select
                                        className="settings-input"
                                        value={language}
                                        onChange={(e) => changeLanguage(e.target.value)}
                                    >
                                        <option value="English">English</option>
                                        <option value="Hindi">Hindi</option>
                                        <option value="Telugu">Telugu</option>
                                        <option value="Tamil">Tamil</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="settings-section">
                                <h2>Security & Privacy</h2>
                                <p style={{ color: '#9ca3af', marginBottom: '20px' }}>
                                    Manage your account security and authentication methods.
                                </p>
                                <button className="settings-btn" onClick={() => alert('Password reset link sent to your email!')}>
                                    Reset Password
                                </button>

                                <div style={{ marginTop: '40px', padding: '20px', background: 'rgba(234, 67, 53, 0.1)', borderRadius: '12px', border: '1px solid rgba(234, 67, 53, 0.2)' }}>
                                    <h3 style={{ color: '#ea4335', marginBottom: '10px' }}>Danger Zone</h3>
                                    <p style={{ fontSize: '0.9rem', color: '#9ca3af', marginBottom: '15px' }}>
                                        Once you delete your account, there is no going back. Please be certain.
                                    </p>
                                    <button style={{ background: 'transparent', border: '1px solid #ea4335', color: '#ea4335', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;

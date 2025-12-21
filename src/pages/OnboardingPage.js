import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, storage } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import './OnboardingPage.css';

const OnboardingPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        department: '',
        year: '1',
        bio: '',
        interests: '',
        profilePic: ''
    });

    useEffect(() => {
        if (auth.currentUser) {
            setFormData(prev => ({
                ...prev,
                fullName: auth.currentUser.displayName || ''
            }));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        if (e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const user = auth.currentUser;
            if (user) {
                let profilePicUrl = '';

                // Upload image if selected
                if (image) {
                    try {
                        const storageRef = ref(storage, `profile_pics/${user.uid}`);
                        await uploadBytes(storageRef, image);
                        profilePicUrl = await getDownloadURL(storageRef);
                    } catch (storageError) {
                        console.error("Image upload failed:", storageError);
                        alert("Note: Profile picture could not be uploaded due to a server issue. Your profile will be saved without it.");
                        // Proceed without the image
                    }
                }

                await setDoc(doc(db, 'users', user.uid), {
                    ...formData,
                    profilePic: profilePicUrl || user.photoURL || '',
                    email: user.email,
                    onboardingCompleted: true,
                    createdAt: new Date().toISOString()
                }, { merge: true });

                navigate('/home');
            }
        } catch (err) {
            console.error("Onboarding error:", err);
            alert("Failed to save details. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="onboarding-page">
            <div className="onboarding-card">
                <div className="onboarding-header">
                    <h1>Complete Your Profile</h1>
                    <p>Tell us a bit about yourself to get started with Google Genesis Club</p>
                </div>

                <form onSubmit={handleSubmit} className="onboarding-form">
                    <div className="form-grid">
                        <div className="form-group full-width" style={{ textAlign: 'center', marginBottom: '20px' }}>
                            <div className="profile-pic-preview">
                                {image ? (
                                    <img src={URL.createObjectURL(image)} alt="Preview" />
                                ) : (
                                    <div className="profile-pic-placeholder">
                                        <span>📷</span>
                                    </div>
                                )}
                            </div>
                            <label className="file-upload-label">
                                {image ? 'Change Photo' : 'Upload Profile Picture'}
                                <input type="file" accept="image/*" onChange={handleImageChange} hidden />
                            </label>
                        </div>

                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 98765 43210"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Department</label>
                            <select name="department" value={formData.department} onChange={handleChange} required>
                                <option value="">Select Department</option>
                                <option value="CSE">CSE</option>
                                <option value="IT">IT</option>
                                <option value="ECE">ECE</option>
                                <option value="AI&DS">AI & DS</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Year of Study</label>
                            <select name="year" value={formData.year} onChange={handleChange} required>
                                <option value="1">1st Year</option>
                                <option value="2">2nd Year</option>
                                <option value="3">3rd Year</option>
                                <option value="4">4th Year</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Brief Bio</label>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="Tell us what you're passionate about..."
                            rows="3"
                        ></textarea>
                    </div>

                    <div className="form-group full-width">
                        <label>Technical Interests (comma separated)</label>
                        <input
                            type="text"
                            name="interests"
                            value={formData.interests}
                            onChange={handleChange}
                            placeholder="React, AI, Cloud, Python..."
                        />
                    </div>

                    <button type="submit" className="onboarding-btn" disabled={loading}>
                        {loading ? "Saving..." : "Start Journey"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default OnboardingPage;

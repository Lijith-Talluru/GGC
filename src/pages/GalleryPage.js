import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import './GalleryPage.css';

// List of allowed admin emails
const ADMIN_EMAILS = [
  'admin@googlegenesisclub.com',
  'lijith@googlegenesisclub.com',
  'talluru.lijith@gmail.com',
  'tallurulijith2005@gmail.com',
  // Add more admin emails here
];

const GalleryPage = () => {
  const [photos, setPhotos] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoDescription, setPhotoDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    // Load photos from localStorage
    const savedPhotos = localStorage.getItem('ggc-gallery-photos');
    if (savedPhotos) {
      setPhotos(JSON.parse(savedPhotos));
    }

    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && ADMIN_EMAILS.includes(currentUser.email)) {
        setIsAdmin(true);
        localStorage.setItem('ggc-admin-logged-in', 'true');
      } else {
        setIsAdmin(false);
        localStorage.removeItem('ggc-admin-logged-in');
      }
    });

    return () => unsubscribe();
  }, []);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
    } else {
      alert('Please select a valid image file.');
    }
  };

  const handlePhotoUpload = async (e) => {
    e.preventDefault();
    
    if (!selectedFile || !photoTitle.trim()) {
      alert('Please select a file and enter a title.');
      return;
    }

    setIsUploading(true);

    try {
      // Convert file to base64 for storage
      const reader = new FileReader();
      reader.onload = () => {
        const newPhoto = {
          id: Date.now(),
          title: photoTitle.trim(),
          description: photoDescription.trim(),
          image: reader.result,
          uploadDate: new Date().toISOString(),
          fileName: selectedFile.name
        };

        const updatedPhotos = [newPhoto, ...photos];
        setPhotos(updatedPhotos);
        localStorage.setItem('ggc-gallery-photos', JSON.stringify(updatedPhotos));

        // Reset form
        setSelectedFile(null);
        setPhotoTitle('');
        setPhotoDescription('');
        document.getElementById('photo-upload').value = '';
        
        alert('Photo uploaded successfully!');
      };
      reader.readAsDataURL(selectedFile);
    } catch (error) {
      console.error('Error uploading photo:', error);
      alert('Error uploading photo. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeletePhoto = (photoId) => {
    if (window.confirm('Are you sure you want to delete this photo?')) {
      const updatedPhotos = photos.filter(photo => photo.id !== photoId);
      setPhotos(updatedPhotos);
      localStorage.setItem('ggc-gallery-photos', JSON.stringify(updatedPhotos));
    }
  };

  const openPhotoModal = (photo) => {
    setSelectedPhoto(photo);
  };

  const closePhotoModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <div className="container">
          <h1>📸 Gallery</h1>
          <p>Capturing moments from our Google Genesis Club journey</p>
          
          {/* Admin Controls */}
          <div className="admin-controls">
            {!user ? (
              <div className="login-prompt">
                <p>Please log in to access admin features</p>
                <a href="/login" className="login-link">Login</a>
              </div>
            ) : !isAdmin ? (
              <div className="access-denied">
                <p>❌ Access Denied</p>
                <p>Only authorized administrators can upload photos.</p>
                <p>Current user: {user.email}</p>
              </div>
            ) : (
              <div className="admin-panel">
                <span className="admin-status">👑 Admin Mode</span>
                <span className="admin-email">Logged in as: {user.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {/* Admin Upload Form */}
        {isAdmin && (
          <div className="upload-section">
            <h2>Upload New Photo</h2>
            <div className="upload-form">
              <div className="form-group">
                <label htmlFor="photo-upload">Select Photo:</label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="photo-title">Title:</label>
                <input
                  id="photo-title"
                  type="text"
                  placeholder="Enter photo title"
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="photo-description">Description (Optional):</label>
                <textarea
                  id="photo-description"
                  placeholder="Enter photo description"
                  value={photoDescription}
                  onChange={(e) => setPhotoDescription(e.target.value)}
                  rows="3"
                />
              </div>
              
              <div className="form-actions">
                <button 
                  type="button" 
                  className="upload-btn"
                  disabled={isUploading}
                  onClick={handlePhotoUpload}
                >
                  {isUploading ? 'Uploading...' : 'Upload Photo'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Photo Gallery */}
        <div className="gallery-grid">
          {photos.length === 0 ? (
            <div className="no-photos">
              <h3>No photos yet!</h3>
              <p>
                {isAdmin 
                  ? "Upload some photos to get started." 
                  : "Check back soon for photos from our events and activities."
                }
              </p>
            </div>
          ) : (
            photos.map((photo) => (
              <div key={photo.id} className="photo-card">
                <div className="photo-container" onClick={() => openPhotoModal(photo)}>
                  <img src={photo.image} alt={photo.title} />
                  <div className="photo-overlay">
                    <h4>{photo.title}</h4>
                    {photo.description && <p>{photo.description}</p>}
                  </div>
                </div>
                
                {isAdmin && (
                  <div className="admin-actions">
                    <button 
                      className="delete-btn"
                      onClick={() => handleDeletePhoto(photo.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="photo-modal" onClick={closePhotoModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closePhotoModal}>×</button>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} />
            <div className="modal-info">
              <h3>{selectedPhoto.title}</h3>
              {selectedPhoto.description && <p>{selectedPhoto.description}</p>}
              <small>
                Uploaded: {new Date(selectedPhoto.uploadDate).toLocaleDateString()}
              </small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;

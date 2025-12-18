import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDrI2-cD8gOIpKeamGeJf10aZLOK2oU7xI",
  authDomain: "ggc-hits-684fb.firebaseapp.com",
  projectId: "ggc-hits-684fb",
  storageBucket: "ggc-hits-684fb.firebasestorage.app",
  messagingSenderId: "198675583284",
  appId: "1:198675583284:web:4dbcf85d6f9c6668f65561",
  measurementId: "G-242VKNVB1V",
  databaseURL: "https://ggc-hits-684fb-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const rtdb = getDatabase(app);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Enable Persistence
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.warn('Firestore persistence failed (multiple tabs)');
  } else if (err.code === 'unimplemented') {
    console.warn('Firestore persistence unsupported');
  }
});

// Analytics
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (e) {
  // Ignored
}

export { analytics };
export default app;

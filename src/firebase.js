// Firebase initialization and Auth helpers
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';

// Project Firebase config (new)
const firebaseConfig = {
  apiKey: "AIzaSyDrI2-cD8gOIpKeamGeJf10aZLOK2oU7xI",
  authDomain: "ggc-hits-684fb.firebaseapp.com",
  projectId: "ggc-hits-684fb",
  storageBucket: "ggc-hits-684fb.firebasestorage.app",
  messagingSenderId: "198675583284",
  appId: "1:198675583284:web:4dbcf85d6f9c6668f65561",
  measurementId: "G-242VKNVB1V"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Initialize Analytics (safe-guarded)
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (_) {
  // Analytics not supported in this environment
}

export { analytics };

export default app;



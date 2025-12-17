// Firebase initialization and Auth helpers
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';

// Project Firebase config (provided)
const firebaseConfig = {
  apiKey: 'AIzaSyASJTTYuS_Nd1mtO5jBeeQ-d-5vqaM2fAg',
  authDomain: 'ggc-hits.firebaseapp.com',
  projectId: 'ggc-hits',
  storageBucket: 'ggc-hits.firebasestorage.app',
  messagingSenderId: '304955020981',
  appId: '1:304955020981:web:ad1c62d2f6c090c89c90fc',
  measurementId: 'G-230W97NNFD'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Initialize Analytics (safe-guarded for environments where it's unsupported)
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (_) {
  // Analytics not supported in this environment (e.g., not in a browser)
}

export { analytics };

export default app;



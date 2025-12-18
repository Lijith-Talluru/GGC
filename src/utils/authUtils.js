import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

// Helper to check if onboarding is needed
export const checkUserOnboarding = async (user, navigate) => {
    if (!user) {
        navigate('/login');
        return;
    }

    try {
        console.log("Checking Firestore for user:", user.uid);
        const userDoc = await getDoc(doc(db, 'users', user.uid));

        if (!userDoc.exists() || !userDoc.data().onboardingCompleted) {
            console.log("Onboarding incomplete, navigating to /onboarding");
            navigate('/onboarding');
        } else {
            console.log("Onboarding complete, navigating to /home");
            navigate('/home');
        }
    } catch (error) {
        console.error("Firestore check failed:", error);

        // If it's a network/offline error, don't just go home if we don't know the status
        // Instead, try to go to onboarding as a safe default for potentially new users
        if (error.message.includes("offline") || error.code === "unavailable") {
            console.warn("Firestore is offline. Redirecting to Home as a fallback.");
            navigate('/home');
        } else {
            navigate('/home');
        }
    }
};

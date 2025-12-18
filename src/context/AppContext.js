import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    // Theme state
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('ggc-theme') || 'dark';
    });

    // Language state
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('ggc-language') || 'English';
    });

    // Apply theme to body
    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('ggc-theme', theme);
    }, [theme]);

    // Save language to localStorage
    useEffect(() => {
        localStorage.setItem('ggc-language', language);
    }, [language]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const changeLanguage = (lang) => {
        setLanguage(lang);
    };

    // Simple translation helper
    const translations = {
        English: {
            settings: "Settings",
            account: "Account",
            notifications: "Notifications",
            appearance: "Appearance",
            security: "Security",
            darkMode: "Dark Mode",
            saveChanges: "Save Changes",
            language: "Language",
            managePrefs: "Manage your account preferences and application settings",
            welcomeMessage: "Build. Learn. Launch. Together.",
            aboutUs: "About Us",
            events: "Events",
            home: "Home",
            about: "About",
            gallery: "Gallery",
            contact: "Contact",
            login: "Login",
            team: "Team",
            logout: "Logout"
        },
        Hindi: {
            settings: "सेटिंग्स",
            account: "खाता",
            notifications: "सूचनाएं",
            appearance: "दिखावट",
            security: "सुरक्षा",
            darkMode: "डार्क मोड",
            saveChanges: "परिवर्तन सहेजें",
            language: "भाषा",
            managePrefs: "अपनी खाता प्राथमिकताएं और एप्लिकेशन सेटिंग्स प्रबंधित करें",
            welcomeMessage: "बनाएं। सीखें। लॉन्च करें। साथ में।",
            aboutUs: "हमारे बारे में",
            events: "कार्यक्रम",
            home: "होम",
            about: "के बारे में",
            gallery: "गैलरी",
            contact: "संपर्क",
            login: "लॉगिन",
            team: "टीम",
            logout: "लॉगआउट"
        },
        Telugu: {
            settings: "సెట్టింగులు",
            account: "ఖాతా",
            notifications: "నోటిఫికేషన్లు",
            appearance: "రూపం",
            security: "భద్రత",
            darkMode: "డార్క్ మోడ్",
            saveChanges: "మార్పులను సేవ్ చేయి",
            language: "భాష",
            managePrefs: "మీ ఖాతా ప్రాధాన్యతలు మరియు అప్లికేషన్ సెట్టింగులను నిర్వహించండి",
            welcomeMessage: "నిర్మించు. నేర్చుకో. ప్రారంభించు. అందరం కలిసి.",
            aboutUs: "మా గురించి",
            events: "కార్యక్రమాలు",
            home: "హోమ్",
            about: "గురించి",
            gallery: "గ్యాలరీ",
            contact: "సంప్రదించండి",
            login: "లాగిన్",
            team: "జట్టు",
            logout: "లాగ్ అవుట్"
        },
        Tamil: {
            settings: "அமைப்புகள்",
            account: "கணக்கு",
            notifications: "அறிவிப்புகள்",
            appearance: "தோற்றம்",
            security: "பாதுகாப்பு",
            darkMode: "இருண்ட பயன்முறை",
            saveChanges: "மாற்றங்களைச் சேமிக்கவும்",
            language: "மொழி",
            managePrefs: "உங்கள் கணக்கு விருப்பத்தேர்வுகள் மற்றும் பயன்பாட்டு அமைப்புகளை நிர்வகிக்கவும்",
            welcomeMessage: "உருவாக்குங்கள். கற்றுக்கொள்ளுங்கள். தொடங்குங்கள். அனைவரும் இணைந்து.",
            aboutUs: "எங்களைப் பற்றி",
            events: "நிகழ்வுகள்",
            home: "முகப்பு",
            about: "பற்றி",
            gallery: "கேலரி",
            contact: "தொடர்பு",
            login: "உள்நுழைக",
            team: "குழு",
            logout: "வெளியேறு"
        }
    };

    const t = (key) => {
        return translations[language]?.[key] || translations['English'][key] || key;
    };

    return (
        <AppContext.Provider value={{ theme, toggleTheme, language, changeLanguage, t }}>
            {children}
        </AppContext.Provider>
    );
};

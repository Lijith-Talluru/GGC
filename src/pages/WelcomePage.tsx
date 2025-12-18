import React, { useCallback, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ParticleTextEffect } from "../components/ui/particle-text-effect";

// Welcome Page component
export default function WelcomePage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  const handleProgress = useCallback((pct: number) => {
    setProgress(pct);
  }, []);

  const handleComplete = useCallback(() => {
    if (progress === 100) return;
    setProgress(100);
    console.log("Welcome Page: Animation complete. Entering home...");
    navigate("/home");
  }, [navigate, progress]);

  // Safety fallback: guaranteed escape after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (progress < 100) {
        console.log("Welcome Page: Fallback to home...");
        handleComplete();
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [handleComplete, progress]);

  return (
    <ParticleTextEffect
      fullScreen
      themedWelcome
      words={["WELCOME TO GOOGLE GENESIS CLUB"]}
      onProgress={handleProgress}
      onComplete={handleComplete}
    />
  );
}

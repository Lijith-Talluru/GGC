import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ParticleTextEffect } from "../components/ui/particle-text-effect";

export default function WelcomePage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  const handleProgress = useCallback((pct: number) => {
    setProgress(pct);
  }, []);

  const handleComplete = useCallback(() => {
    setProgress(100);
    setTimeout(() => navigate("/home"), 250);
  }, [navigate]);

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



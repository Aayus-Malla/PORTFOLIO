"use client";

import { useState, useEffect } from "react";
import Intro from "./components/Intro";
import MainFrame from "./components/MainFrame";

export default function Home() {
  // This state starts as 'true' (showing the intro)
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Set a timer
    const timer = setTimeout(() => {
      setShowIntro(false); // After 5 seconds, set showIntro to false
    }, 5000);

    // Clean up the timer if the user leaves the page
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      {showIntro ? <Intro /> : <MainFrame />}
    </main>
  );
}
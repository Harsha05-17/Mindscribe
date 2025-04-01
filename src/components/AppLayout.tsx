import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "./SplashScreen";
import AuthPage from "./AuthPage";
import OnboardingTutorial from "./OnboardingTutorial";
import EnhancedDashboard from "./EnhancedDashboard";

const AppLayout = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem("mindscribe_has_visited");
    if (hasVisited) {
      setIsFirstVisit(false);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);

    // Show onboarding for first-time users
    if (isFirstVisit) {
      setShowOnboarding(true);
      localStorage.setItem("mindscribe_has_visited", "true");
    }
  };

  const handleGuestLogin = () => {
    setIsAuthenticated(true);

    // Show onboarding for first-time users
    if (isFirstVisit) {
      setShowOnboarding(true);
      localStorage.setItem("mindscribe_has_visited", "true");
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  const handleOnboardingSkip = () => {
    setShowOnboarding(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 overflow-x-hidden">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      <AnimatePresence>
        {!showSplash && !isAuthenticated && (
          <AuthPage onLogin={handleLogin} onGuestLogin={handleGuestLogin} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <EnhancedDashboard />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showOnboarding && (
          <OnboardingTutorial
            onComplete={handleOnboardingComplete}
            onSkip={handleOnboardingSkip}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AppLayout;

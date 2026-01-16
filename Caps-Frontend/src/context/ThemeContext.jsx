"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || 'light'; // default to light instead of auto
  };

  /////////////
  // All code is commented-out because the dark theme is not implemented in project
  ////////////


  // const getInitialTheme = () => {
  //   if (typeof window === 'undefined') return 'dark';
  //   return localStorage.getItem('theme') || 'dark'; // default to dark
  // };

  // const [theme, setTheme] = useState(getInitialTheme);
  // NEW: State to hold the currently active theme (light or dark)
  const [effectiveTheme, setEffectiveTheme] = useState('light');

  useEffect(() => {
    const applyTheme = () => {
      let newEffectiveTheme = theme;

      if (theme === 'auto') {
        const now = new Date();
        const hourInIST = parseInt(
          now.toLocaleTimeString('en-US', {
            timeZone: 'Asia/Kolkata',
            hour12: false,
            hour: '2-digit',
          }),
          10
        );
        // Dark mode between 6 PM (18:00) and 5:59 AM
        newEffectiveTheme = hourInIST >= 18 || hourInIST < 6 ? 'dark' : 'light';
      }

      // Update the state for other components to consume
      setEffectiveTheme(newEffectiveTheme);

      // Apply the class to the root <html> element for CSS styling
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(newEffectiveTheme);
    };

    applyTheme();

    // If in 'auto' mode, set up an interval to check the time periodically
    if (theme === 'auto') {
      const intervalId = setInterval(applyTheme, 60000); // Check every minute
      return () => clearInterval(intervalId); // Cleanup on unmount
    }
  }, [theme]);

  const value = {
    // theme, // The user's setting: 'light', 'dark', or 'auto'
    effectiveTheme, // The resulting theme: 'light' or 'dark'
    setTheme: (newTheme) => {
      // localStorage.setItem('theme', newTheme);
      // setTheme(newTheme);
    },
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

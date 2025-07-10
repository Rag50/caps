'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || 'light';
  };

  const [themeState, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;

    const applyTheme = () => {
      root.classList.remove('light', 'dark');
      root.classList.add(themeState);
    };

    applyTheme(); // Initial run
  }, [themeState]);

  const value = {
    theme: themeState,

    setTheme: (newTheme) => {
      localStorage.setItem('theme', newTheme);
      setThemeState(newTheme);
    },

    toggleTheme: () => {
      const newTheme = themeState === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      setThemeState(newTheme);
    },
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

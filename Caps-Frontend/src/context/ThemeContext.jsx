'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'system';
    return localStorage.getItem('theme') || 'system';
  };

  const [themeState, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const getEffectiveTheme = () =>
      themeState === 'system'
        ? mediaQuery.matches
          ? 'dark'
          : 'light'
        : themeState;

    const applyTheme = () => {
      root.classList.remove('light', 'dark');
      root.classList.add(getEffectiveTheme());
    };

    applyTheme(); // Initial run

    // If system is selected, listen for changes
    if (themeState === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
    }

    return () => {
      mediaQuery.removeEventListener('change', applyTheme);
    };
  }, [themeState]);

  const value = {
    theme: themeState,

    setTheme: (newTheme) => {
      localStorage.setItem('theme', newTheme);
      setThemeState(newTheme);
    },

    toggleTheme: () => {
      const isDark =
        themeState === 'dark' ||
        (themeState === 'system' &&
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);

      const newTheme = isDark ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      setThemeState(newTheme);
    },
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

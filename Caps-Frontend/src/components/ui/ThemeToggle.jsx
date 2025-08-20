'use client';

import { useTheme } from '../../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  // The 'theme' from context can be 'light', 'dark', or 'auto'
  const { theme, setTheme } = useTheme();

  // This state determines the actual visual theme (light/dark) for the UI
  const [effectiveTheme, setEffectiveTheme] = useState('light');

  // This effect calculates the effective theme based on the context's theme state
  useEffect(() => {
    let currentTheme = 'light'; // Default to light

    if (theme === 'auto') {
      const now = new Date();
      // Get the current hour in Indian Standard Time (IST)
      const hourInIST = parseInt(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
        }),
        10
      );
      // Set dark mode from 6 PM (18:00) to 5:59 AM
      currentTheme = hourInIST >= 18 || hourInIST < 6 ? 'dark' : 'light';
    } else {
      // If not in auto mode, the effective theme is the user-selected theme
      currentTheme = theme;
    }
    setEffectiveTheme(currentTheme);
  }, [theme]);


  // This function now toggles between light and dark, overriding the auto setting.
  const handleToggle = () => {
    const newTheme = effectiveTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const isDarkMode = effectiveTheme === 'dark';

  return (
    <div
      onClick={handleToggle}
      // Reverted to a two-state container
      className="relative flex items-center w-16 h-8 p-1 transition-colors duration-300 bg-gray-200 rounded-full cursor-pointer dark:bg-gray-700"
    >
      {/* The sliding circle element */}
      <div
        className={`absolute w-6 h-6 bg-white dark:bg-gray-900 border dark:border-gray-600 rounded-full transition-transform duration-300 transform ${
          isDarkMode ? 'translate-x-[30px]' : 'translate-x-[2px]'
        }`}
      ></div>

      {/* Container for the two icons */}
      <div className="relative z-10 flex items-center justify-between w-full h-full px-1">
        {/* Sun Icon */}
        <FiSun
          className={`w-5 h-5 transition-colors duration-300 ${
            !isDarkMode ? 'text-yellow-400' : 'text-gray-400 dark:text-gray-500'
          }`}
        />
        {/* Moon Icon */}
        <FiMoon
          className={`w-5 h-5 transition-colors duration-300 ${
            isDarkMode ? 'text-blue-500' : 'text-gray-400 dark:text-gray-500'
          }`}
        />
      </div>
    </div>
  );
}

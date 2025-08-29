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
      currentTheme = hourInIST >= 22 || hourInIST < 6 ? 'dark' : 'light';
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
      className="flex relative items-center p-1 w-16 h-8 bg-gray-200 rounded-full transition-colors duration-300 cursor-pointer dark:bg-[#1C1D1F]"
    >
      {/* The sliding circle element */}
      <div
        className={`absolute w-6 h-6 bg-white dark:bg-[#313131] border dark:border-[#313131] rounded-full transition-transform duration-300 transform ${
          isDarkMode ? 'translate-x-[30px]' : 'translate-x-[2px]'
        }`}
      ></div>

      {/* Container for the two icons */}
      <div className="flex relative z-10 justify-between items-center px-1 w-full h-full">
        {/* Sun Icon */}
        <FiSun
          className={`w-5 h-5 transition-colors duration-300 ${
            !isDarkMode ? 'text-yellow-400' : 'text-gray-400 dark:text-gray-500'
          }`}
        />
        {/* Moon Icon */}
        <FiMoon
          className={`w-5 h-5 transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-gray-400 dark:text-gray-500'
          }`}
        />
      </div>
    </div>
  );
}

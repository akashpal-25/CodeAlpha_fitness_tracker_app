import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2.5 rounded-xl bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/20 shadow-lg text-amber-500 dark:text-blue-400 transition-all hover:scale-110"
      aria-label="Toggle Theme"
    >
      {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
    </button>
  );
}
import React from 'react';
import { FiActivity } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ darkMode, setDarkMode, activeTab, setActiveTab }) {
  const navItems = ['Dashboard', 'Activities', 'Analytics', 'Live GPS Tracker', 'Goals & BMI'];
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border-b border-white/20 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400">
            <FiActivity className="w-6 h-6 animate-pulse" />
            <span>FlexPulse</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-800/40'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
        </div>
      </div>
      
      {/* Mobile Nav Subbar */}
      <div className="md:hidden flex justify-around border-t border-white/10 bg-white/40 dark:bg-slate-900/40 py-2">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => setActiveTab(item)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === item
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}
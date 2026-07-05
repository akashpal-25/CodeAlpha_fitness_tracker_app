import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-6 border-t border-white/10 mt-12 bg-white/20 dark:bg-slate-950/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-400">
        <p>© 2026 FlexPulse Tracker App. All rights reserved.</p>
        <p>Built with React, Vite & Tailwind CSS</p>
      </div>
    </footer>
  );
}
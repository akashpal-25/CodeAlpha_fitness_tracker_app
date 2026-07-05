import React, { useState, useEffect } from 'react';
import { FiTrendingUp } from 'react-icons/fi';
import { QUOTES } from '../utils/storage';

export default function Quote() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="w-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 dark:border-indigo-500/30 rounded-2xl p-4 flex items-center gap-3 backdrop-blur-md">
      <div className="p-2 rounded-lg bg-indigo-500 text-white">
        <FiTrendingUp className="w-5 h-5" />
      </div>
      <p className="text-sm font-medium text-slate-700 dark:text-slate-200 italic">
        "{quote}"
      </p>
    </div>
  );
}
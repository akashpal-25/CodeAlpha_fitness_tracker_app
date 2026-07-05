import React, { useState } from 'react';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (!weight || !height) return;
    const heightInMeters = Number(height) / 100;
    const calculatedBmi = (Number(weight) / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(calculatedBmi);

    if (calculatedBmi < 18.5) setStatus('Underweight');
    else if (calculatedBmi < 24.9) setStatus('Normal Weight');
    else if (calculatedBmi < 29.9) setStatus('Overweight');
    else setStatus('Obese');
  };

  return (
    <div className="p-6 rounded-2xl border border-white/20 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl shadow-xl">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">BMI Index Calculator</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <form onSubmit={calculateBMI} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Weight (kg)</label>
            <input required type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 70" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white text-sm focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Height (cm)</label>
            <input required type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 175" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white text-sm focus:outline-none" />
          </div>
          <button type="submit" className="w-full py-2 rounded-xl bg-purple-600 text-white font-semibold text-sm hover:bg-purple-700 transition-colors">
            Analyze Metrics
          </button>
        </form>

        <div className="flex flex-col items-center justify-center p-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl h-full min-h-[160px]">
          {bmi ? (
            <div className="text-center space-y-1">
              <span className="text-xs uppercase font-bold text-slate-400">Your Calculated Score</span>
              <h2 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">{bmi}</h2>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Status: {status}</p>
            </div>
          ) : (
            <p className="text-xs text-center font-medium text-slate-400">Enter your dimensions to map weight distribution indexes.</p>
          )}
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';

export default function Progress({ goals, onUpdateGoals, activities }) {
  const [editingGoals, setEditingGoals] = useState({ ...goals });

  const handleUpdate = (e) => {
    e.preventDefault();
    onUpdateGoals(editingGoals);
  };

  // Compute Weekly metrics
  const uniqueWorkoutDays = new Set(activities.map(a => a.date)).size;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-6 rounded-2xl border border-white/20 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Adjust Your Targets</h3>
        <form onSubmit={handleUpdate} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Daily Steps Target</label>
            <input type="number" value={editingGoals.dailySteps} onChange={e => setEditingGoals({...editingGoals, dailySteps: Number(e.target.value)})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white text-sm focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Daily Calorie Target (kcal)</label>
            <input type="number" value={editingGoals.dailyCalories} onChange={e => setEditingGoals({...editingGoals, dailyCalories: Number(e.target.value)})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white text-sm focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Weekly Workouts Target (Days)</label>
            <input type="number" value={editingGoals.weeklyWorkouts} onChange={e => setEditingGoals({...editingGoals, weeklyWorkouts: Number(e.target.value)})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white text-sm focus:outline-none" />
          </div>
          <button type="submit" className="w-full py-2 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors">
            Apply Changes
          </button>
        </form>
      </div>

      <div className="p-6 rounded-2xl border border-white/20 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl shadow-xl flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Weekly Summary Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">
                <span>Active Target Consistency</span>
                <span>{uniqueWorkoutDays} / {goals.weeklyWorkouts} Days</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: `${Math.min((uniqueWorkoutDays / goals.weeklyWorkouts) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-4 mt-4 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-xl">
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 text-center">
            {uniqueWorkoutDays >= goals.weeklyWorkouts ? "🎉 Weekly Routine complete! Outstanding hustle!" : "🔥 Consistency breeds habits. Keep checking days off!"}
          </p>
        </div>
      </div>
    </div>
  );
}
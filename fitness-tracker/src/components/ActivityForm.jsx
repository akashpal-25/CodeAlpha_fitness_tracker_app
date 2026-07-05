import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const CATEGORIES = ['Running', 'Walking', 'Cycling', 'Yoga', 'Strength', 'Cardio'];

export default function ActivityForm({ isOpen, onClose, onSave, editActivity }) {
  const [form, setForm] = useState({ name: '', category: 'Running', duration: '', calories: '', steps: '', date: '' });

  useEffect(() => {
    if (editActivity) {
      setForm(editActivity);
    } else {
      setForm({ name: '', category: 'Running', duration: '', calories: '', steps: '', date: new Date().toISOString().split('T')[0] });
    }
  }, [editActivity, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.duration || !form.calories) return;
    onSave({
      ...form,
      duration: Number(form.duration),
      calories: Number(form.calories),
      steps: Number(form.steps || 0)
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg">
              <FiX className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
              {editActivity ? 'Edit Activity' : 'Add Activity'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Activity Name</label>
                <input required type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Category</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Duration (mins)</label>
                  <input required type="number" min="1" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Calories (kcal)</label>
                  <input required type="number" min="0" value={form.calories} onChange={e => setForm({...form, calories: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Steps (Optional)</label>
                  <input type="number" min="0" value={form.steps} onChange={e => setForm({...form, steps: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500 uppercase">Date</label>
                  <input required type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <button type="submit" className="w-full py-2.5 mt-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-500/10">
                Save Activity
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
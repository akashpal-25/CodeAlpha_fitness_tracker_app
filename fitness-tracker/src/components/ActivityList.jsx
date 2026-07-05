import React, { useState } from 'react';
import { FiSearch, FiPlus, FiInbox } from 'react-icons/fi';
import ActivityCard from './ActivityCard';

export default function ActivityList({ activities, onEdit, onDelete, onAddClick }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = activities.filter(act => {
    const matchesSearch = act.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || act.category === filter;
    return matchesSearch && matchesFilter;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search logs..." 
            value={search} 
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={filter} 
            onChange={e => setFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Running">Running</option>
            <option value="Walking">Walking</option>
            <option value="Cycling">Cycling</option>
            <option value="Yoga">Yoga</option>
            <option value="Strength">Strength</option>
            <option value="Cardio">Cardio</option>
          </select>
          <button 
            onClick={onAddClick}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-500/10"
          >
            <FiPlus /> Add
          </button>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <FiInbox className="w-10 h-10 text-slate-300 dark:text-slate-700 mb-2" />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No fitness activities tracked yet.</p>
          </div>
        ) : (
          filtered.map(act => (
            <ActivityCard key={act.id} activity={act} onEdit={onEdit} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  );
}
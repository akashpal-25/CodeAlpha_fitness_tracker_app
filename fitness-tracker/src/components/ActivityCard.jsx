import React from "react";
import { FiEdit2, FiTrash2, FiTrendingUp, FiClock } from "react-icons/fi";
import { FaFire } from "react-icons/fa";

export default function ActivityCard({ activity, onEdit, onDelete }) {
  return (
    <div className="p-4 rounded-xl border border-white/20 dark:border-slate-800/80 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:border-indigo-500/40">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            {activity.category}
          </span>

          <span className="text-xs text-slate-400">
            {activity.date}
          </span>
        </div>

        <h4 className="text-base font-bold text-slate-800 dark:text-white">
          {activity.name}
        </h4>

        <div className="flex gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
          <span className="flex items-center gap-1">
            <FiClock />
            {activity.duration} min
          </span>

          <span className="flex items-center gap-1">
            <FaFire />
            {activity.calories} kcal
          </span>

          {Number(activity.steps) > 0 && (
            <span className="flex items-center gap-1">
              <FiTrendingUp />
              {activity.steps} steps
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 border-slate-100 dark:border-slate-800 pt-2 sm:pt-0">
        <button
          onClick={() => onEdit(activity)}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        >
          <FiEdit2 className="w-4 h-4" />
        </button>

        <button
          onClick={() => onDelete(activity.id)}
          className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
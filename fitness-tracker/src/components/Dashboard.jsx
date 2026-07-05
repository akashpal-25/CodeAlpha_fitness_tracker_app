import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiClock, FiDroplet } from 'react-icons/fi';
import { FaFire } from 'react-icons/fa';

export default function Dashboard({ activities, goals, waterIntake, setWaterIntake }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayActivities = activities.filter((a) => a.date === todayStr);

  const stats = todayActivities.reduce(
    (acc, curr) => {
      acc.steps += Number(curr.steps || 0);
      acc.calories += Number(curr.calories || 0);
      acc.duration += Number(curr.duration || 0);
      return acc;
    },
    { steps: 0, calories: 0, duration: 0 }
  );

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const dashboardCards = [
    {
      title: "Today's Steps",
      value: `${stats.steps} / ${goals.dailySteps}`,
      icon: <FiTrendingUp />,
      color: 'from-blue-500 to-cyan-500',
      percentage: Math.min((stats.steps / goals.dailySteps) * 100, 100),
    },
    {
      title: 'Calories Burned',
      value: `${stats.calories} / ${goals.dailyCalories} kcal`,
      icon: <FaFire />,
      color: 'from-orange-500 to-amber-500',
      percentage: Math.min((stats.calories / goals.dailyCalories) * 100, 100),
    },
    {
      title: 'Workout Duration',
      value: `${stats.duration} mins`,
      icon: <FiClock />,
      color: 'from-emerald-500 to-teal-500',
      percentage: Math.min((stats.duration / 60) * 100, 100),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dashboardCards.map((card, idx) => (
          <motion.div
            key={card.title}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: idx * 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-white/20 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 p-6 backdrop-blur-xl shadow-xl flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {card.title}
                </p>
                <h3 className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">
                  {card.value}
                </h3>
              </div>

              <div
                className={`p-3 rounded-xl bg-gradient-to-br ${card.color} text-white shadow-md`}
              >
                {card.icon}
              </div>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${card.color}`}
                style={{ width: `${card.percentage}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/20 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 p-6 backdrop-blur-xl shadow-xl"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-500 text-white shadow-md">
              <FiDroplet className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Water Intake Tracker
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Goal: {goals.dailyWater} Glasses a day
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <span className="text-xl font-bold text-slate-800 dark:text-white">
              {waterIntake} / {goals.dailyWater} Glasses
            </span>

            <div className="flex gap-1">
              <button
                onClick={() => setWaterIntake(Math.max(0, waterIntake - 1))}
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
              >
                -
              </button>

              <button
                onClick={() => setWaterIntake(waterIntake + 1)}
                className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
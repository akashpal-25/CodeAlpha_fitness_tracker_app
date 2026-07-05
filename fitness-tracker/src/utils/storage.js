export const getLocalData = (key, defaultValue) => {
  const stored = localStorage.getItem(key);
  if (!stored) return defaultValue;
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaultValue;
  }
};

export const setLocalData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const INITIAL_ACTIVITIES = [];

export const INITIAL_GOALS = {
  dailySteps: 10000,
  dailyCalories: 2500,
  dailyWater: 8, // in glasses
  weeklyWorkouts: 5
};

export const QUOTES = [
  "The only bad workout is the one that didn't happen.",
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "What gets measured gets managed. Keep tracking!",
  "Success isn't always about greatness. It's about consistency.",
  "Push harder than yesterday if you want a different tomorrow."
];
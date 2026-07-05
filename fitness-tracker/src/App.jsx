import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ActivityList from './components/ActivityList';
import ActivityForm from './components/ActivityForm';
import Charts from './components/Charts';
import Progress from './components/Progress';
import BMICalculator from './components/BMICalculator';
import LiveTracker from './components/LiveTracker'; // Integrated Live Tracker Component
import Quote from './components/Quote';
import Footer from './components/Footer';
import { getLocalData, setLocalData, INITIAL_ACTIVITIES, INITIAL_GOALS } from './utils/storage';
import { FiCheckCircle } from 'react-icons/fi';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => getLocalData('darkMode', true));
  const [activities, setActivities] = useState(() => getLocalData('activities', INITIAL_ACTIVITIES));
  const [goals, setGoals] = useState(() => getLocalData('goals', INITIAL_GOALS));
  const [waterIntake, setWaterIntake] = useState(() => getLocalData('waterIntake', 3));
  const [activeTab, setActiveTab] = useState('Dashboard');
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [notification, setNotification] = useState('');

  // Sync dark mode configuration
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setLocalData('darkMode', darkMode);
  }, [darkMode]);

  // Sync system wide state items
  useEffect(() => { setLocalData('activities', activities); }, [activities]);
  useEffect(() => { setLocalData('goals', goals); }, [goals]);
  useEffect(() => { setLocalData('waterIntake', waterIntake); }, [waterIntake]);

  const triggerNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleSaveActivity = (data) => {
    if (editingActivity) {
      setActivities(activities.map(a => a.id === editingActivity.id ? { ...data, id: editingActivity.id } : a));
      triggerNotification('Activity log successfully edited.');
    } else {
      setActivities([...activities, { ...data, id: Date.now().toString() }]);
      triggerNotification('New workout entry safely submitted!');
    }
    setEditingActivity(null);
  };

  const handleDeleteActivity = (id) => {
    if (window.confirm("Are you sure you want to permanently delete this item?")) {
      setActivities(activities.filter(a => a.id !== id));
      triggerNotification('Selected metrics tracking entry deleted.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-tr from-slate-100 via-slate-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Toast Banner Alerts */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-xl shadow-2xl">
          <FiCheckCircle className="text-emerald-500 w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Quote />

        {/* Tab 1: Dashboard View */}
        {activeTab === 'Dashboard' && (
          <Dashboard activities={activities} goals={goals} waterIntake={waterIntake} setWaterIntake={setWaterIntake} />
        )}

        {/* Tab 2: Manual Log List View */}
        {activeTab === 'Activities' && (
          <div className="p-6 rounded-2xl border border-white/20 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl shadow-xl">
            <ActivityList 
              activities={activities} 
              onEdit={(act) => { setEditingActivity(act); setIsFormOpen(true); }}
              onDelete={handleDeleteActivity}
              onAddClick={() => { setEditingActivity(null); setIsFormOpen(true); }} 
            />
          </div>
        )}

        {/* Tab 3: Analytical Charts View */}
        {activeTab === 'Analytics' && (
          <Charts activities={activities} />
        )}

        {/* Tab 4: Live GPS Tracker View */}
        {activeTab === 'Live GPS Tracker' && (
          <LiveTracker onSaveActivity={handleSaveActivity} />
        )}

        {/* Tab 5: Targets Config and BMI View */}
        {activeTab === 'Goals & BMI' && (
          <div className="space-y-6">
            <Progress goals={goals} onUpdateGoals={(updated) => { setGoals(updated); triggerNotification('Fitness rules updated.'); }} activities={activities} />
            <BMICalculator />
          </div>
        )}
      </main>

      <ActivityForm 
        isOpen={isFormOpen} 
        onClose={() => { setIsFormOpen(false); setEditingActivity(null); }} 
        onSave={handleSaveActivity} 
        editActivity={editingActivity} 
      />

      <Footer />
    </div>
  );
}
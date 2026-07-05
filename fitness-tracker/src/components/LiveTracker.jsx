import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiSquare, FiMapPin, FiTrendingUp, FiClock } from 'react-icons/fi';

export default function LiveTracker({ onSaveActivity }) {
  const [isTracking, setIsTracking] = useState(false);
  const [liveSteps, setLiveSteps] = useState(0);
  const [distance, setDistance] = useState(0); // Kilometers mein
  const [seconds, setSeconds] = useState(0);

  const timerRef = useRef(null);
  const lastPositionRef = useRef(null);
  const watchIdRef = useRef(null);

  // 1. Live Timer Logic
  useEffect(() => {
    if (isTracking) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTracking]);

  // 2. Haversine Formula: Do GPS coordinates ke beech ka distance (km) nikalne ke liye
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // 3. GPS & Accelerometer Start/Stop Tracking
  const startLiveTracking = () => {
    setIsTracking(true);
    setLiveSteps(0);
    setDistance(0);
    setSeconds(0);
    lastPositionRef.current = null;

    // --- A. GPS LIVE GEOLOCATION ---
    if ("geolocation" in navigator) {
      watchIdRef.current = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          // Sirf achhe signal (accuracy < 30 meters) par track karein taaki data galat na ho
          if (accuracy < 30) {
            if (lastPositionRef.current) {
              const kmDiff = calculateDistance(
                lastPositionRef.current.latitude,
                lastPositionRef.current.longitude,
                latitude,
                longitude
              );
              // Agar user sach mein hila hai (noise filter karne ke liye 5 meters se zyada)
              if (kmDiff > 0.005) {
                setDistance((prev) => prev + kmDiff);
                // Har 0.7 meters par approx 1 step (agar phone shake detect na bhi kare)
                setLiveSteps((prev) => prev + Math.round(kmDiff * 1300));
              }
            }
            lastPositionRef.current = { latitude, longitude };
          }
        },
        (err) => console.error("GPS Error: ", err),
        { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
      );
    }

    // --- B. MOBILE STEP COUNTER SHAKE SENSOR ---
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      // iOS devices ke liye permission pop-up
      DeviceMotionEvent.requestPermission()
        .then(permissionState => {
          if (permissionState === 'granted') {
            window.addEventListener('devicemotion', handleMotion);
          }
        });
    } else {
      // Android aur normal browsers ke liye
      window.addEventListener('devicemotion', handleMotion);
    }
  };

  // Mobile shake detecting threshold variable
  let lastX = null, lastY = null, lastZ = null;
  let moveCounter = 0;

  const handleMotion = (event) => {
    const acc = event.accelerationIncludingGravity;
    if (!acc) return;

    if (lastX !== null) {
      let deltaX = Math.abs(lastX - acc.x);
      let deltaY = Math.abs(lastY - acc.y);
      let deltaZ = Math.abs(lastZ - acc.z);

      // Agar phone ek limit se zyada shake hua (matlab user chal raha hai)
      if ((deltaX + deltaY + deltaZ) > 12) {
        moveCounter++;
        if (moveCounter >= 2) { // 2 shakes = approx 1 step combo
          setLiveSteps((prev) => prev + 1);
          moveCounter = 0;
        }
      }
    }
    lastX = acc.x;
    lastY = acc.y;
    lastZ = acc.z;
  };

  const stopLiveTracking = () => {
    setIsTracking(false);
    if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
    window.removeEventListener('devicemotion', handleMotion);

    // Data save karne ka object banana
    const finalDuration = Math.max(1, Math.round(seconds / 60));
    const calculatedCalories = Math.round(distance * 65); // Average 65 kcal per km

    if (distance > 0 || liveSteps > 0) {
      onSaveActivity({
        name: 'Live Outdoor Workout',
        category: 'Running',
        duration: finalDuration,
        calories: calculatedCalories || Math.round(liveSteps * 0.04),
        steps: liveSteps,
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="p-6 rounded-2xl border border-white/20 dark:border-slate-800 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl shadow-xl space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">GPS Live Outdoor Tracker</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Phone lekar bahar niklein aur live tracking check karein!</p>
        </div>
        {!isTracking ? (
          <button onClick={startLiveTracking} className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all">
            <FiPlay /> Start Workout
          </button>
        ) : (
          <button onClick={stopLiveTracking} className="flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-red-500/20 transition-all">
            <FiSquare /> Stop & Save
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800 rounded-xl">
          <FiClock className="mx-auto mb-1 text-indigo-500 w-5 h-5" />
          <span className="block text-xs font-semibold text-slate-400 uppercase">Duration</span>
          <span className="text-xl font-extrabold text-slate-800 dark:text-white">{formatTime(seconds)}</span>
        </div>
        <div className="p-4 bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800 rounded-xl">
          <FiMapPin className="mx-auto mb-1 text-blue-500 w-5 h-5" />
          <span className="block text-xs font-semibold text-slate-400 uppercase">Distance</span>
          <span className="text-xl font-extrabold text-slate-800 dark:text-white">{distance.toFixed(3)} <span className="text-xs">km</span></span>
        </div>
        <div className="p-4 bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800 rounded-xl">
          <FiTrendingUp className="mx-auto mb-1 text-emerald-500 w-5 h-5" />
          <span className="block text-xs font-semibold text-slate-400 uppercase">Live Steps</span>
          <span className="text-xl font-extrabold text-slate-800 dark:text-white">{liveSteps}</span>
        </div>
      </div>
    </div>
  );
}
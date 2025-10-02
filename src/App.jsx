import React, { useState, useEffect, useRef } from 'react';
import CountdownForm from './components/CountdownForm';
import CountdownDisplay from './components/CountdownDisplay';

// constants
const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR   = MINUTE * 60;
const DAY    = HOUR * 24;

export default function App() {
  // list of timers: { id, title, targetMs, totalMs, remainingMs, finished }
  const [timers, setTimers] = useState([]);
  const [showOverlayForm, setShowOverlayForm] = useState(false);

  const intervalRef = useRef(null);

  // start/stop global interval depending on timers length
  useEffect(() => {
    if (timers.length > 0 && !intervalRef.current) {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        setTimers(prev => prev.map(t => {
          if (t.finished) return t;
          const remainingMs = t.targetMs - now;
          if (remainingMs <= 0) {
            return { ...t, remainingMs: 0, finished: true };
          }
          return { ...t, remainingMs: Math.max(0, remainingMs) };
        }));
      }, 1000);
    }

    if (timers.length === 0 && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      // cleanup (component unmount)
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timers]);

  // helper to add new timer
  const addTimer = ({ title: t, date, time }) => {
    const titleToUse = (t || '').trim() || 'Countdown';
    const timeToUse = time || '00:00';
    const iso = `${date}T${timeToUse}:00`;
    const ms = new Date(iso).getTime();
    if (isNaN(ms)) {
      alert('Invalid date/time format. Please try again.');
      return;
    }
    if (ms <= Date.now()) {
      alert('The selected date/time is in the past. Please choose a future date/time.');
      return;
    }

    const totalMs = ms - Date.now();
    const newTimer = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,
      title: titleToUse,
      targetMs: ms,
      totalMs,
      remainingMs: totalMs,
      finished: false,
    };

    setTimers(prev => [newTimer, ...prev]); // newest first
    setShowOverlayForm(false);
  };

  // remove a timer (Close button)
  const removeTimer = (id) => {
    setTimers(prev => prev.filter(t => t.id !== id));
  };

  // reset a timer to original duration (Reset button)
  const resetTimer = (id) => {
    setTimers(prev => prev.map(t => {
      if (t.id !== id) return t;
      const newTarget = Date.now() + t.totalMs;
      return {
        ...t,
        targetMs: newTarget,
        remainingMs: t.totalMs,
        finished: false,
      };
    }));
  };

  const openOverlay = () => setShowOverlayForm(true);
  const closeOverlay = () => setShowOverlayForm(false);

  // compute parts for display (days/h/m/s and degree)
  const computeParts = (timer) => {
    const remaining = timer.remainingMs;
    const total = timer.totalMs > 0 ? timer.totalMs : 1;
    const days = Math.floor(remaining / DAY);
    const hours = Math.floor((remaining % DAY) / HOUR);
    const minutes = Math.floor((remaining % HOUR) / MINUTE);
    const seconds = Math.floor((remaining % MINUTE) / SECOND);

    let progress = Math.ceil(((total - remaining) / total) * 100);
    if (progress < 0) progress = 0;
    if (progress > 100) progress = 100;
    const degree = Math.ceil(360 - (progress * 3.6));

    return { days, hours, minutes, seconds, degree };
  };

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <div className="app">
      {/* If no timers yet and overlay closed, show initial form (same as before) */}
      {timers.length === 0 && !showOverlayForm && (
        <CountdownForm onStart={addTimer} minDate={todayISO} />
      )}

      {/* The display that shows multiple timers (or the "No event" message). */}
      <CountdownDisplay
        timers={timers}
        computeParts={computeParts}
        onClose={removeTimer}
        onReset={resetTimer}
        onOpenNew={openOverlay}
      />

      {/* overlay form to add new timer */}
      {showOverlayForm && (
        <div className="overlay-form-wrapper">
          <CountdownForm
            onStart={addTimer}
            onCancel={closeOverlay}
            minDate={todayISO}
            isOverlay={true}
          />
        </div>
      )}
    </div>
  );
}

import React, { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';
import { useSound } from './SoundContext';

const TimerContext = createContext(null);

const LEGACY_TIMERS_KEY = 'studysphere_timers';
const TIMERS_KEY = 'nexora_timers';

export const TimerProvider = ({ children }) => {
  const { playSound } = useSound();
  const [timers, setTimers] = useState({});
  const [activeTimerId, setActiveTimerId] = useState(null);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedTimeRef = useRef(null);

  // Load timers from localStorage on mount
  useEffect(() => {
    const legacyTimers = localStorage.getItem(LEGACY_TIMERS_KEY);
    if (legacyTimers && !localStorage.getItem(TIMERS_KEY)) {
      localStorage.setItem(TIMERS_KEY, legacyTimers);
    }

    const savedTimers = localStorage.getItem(TIMERS_KEY) ?? legacyTimers;
    if (savedTimers) {
      try {
        const parsed = JSON.parse(savedTimers);
        const now = Date.now();
        
        // Restore timers and adjust time left based on elapsed time
        const restoredTimers = {};
        Object.keys(parsed).forEach(timerId => {
          const timer = parsed[timerId];
          if (timer.isActive && timer.pausedAt) {
            // Timer was paused, restore paused state
            restoredTimers[timerId] = {
              ...timer,
              isActive: false,
              isPaused: true,
            };
          } else if (timer.isActive && timer.startTime) {
            // Timer was running, calculate remaining time
            const elapsed = Math.floor((now - timer.startTime) / 1000);
            const newTimeLeft = Math.max(0, timer.timeLeft - elapsed);
            
            restoredTimers[timerId] = {
              ...timer,
              timeLeft: newTimeLeft,
              startTime: newTimeLeft > 0 ? now - (timer.duration - newTimeLeft) * 1000 : null,
              isActive: newTimeLeft > 0,
              isPaused: false,
            };
            
            if (newTimeLeft > 0) {
              setActiveTimerId(timerId);
            }
          } else {
            restoredTimers[timerId] = timer;
          }
        });
        
        setTimers(restoredTimers);
      } catch (err) {
        console.error('Error loading timers from localStorage:', err);
      }
    }
  }, []);

  // Save timers to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(TIMERS_KEY, JSON.stringify(timers));
  }, [timers]);

  // Timer countdown logic
  useEffect(() => {
    if (activeTimerId && timers[activeTimerId]) {
      const timer = timers[activeTimerId];
      
      if (timer.isActive && !timer.isPaused && timer.timeLeft > 0) {
        intervalRef.current = setInterval(() => {
          setTimers(prev => {
            const currentTimer = prev[activeTimerId];
            if (!currentTimer || !currentTimer.isActive || currentTimer.isPaused) {
              return prev;
            }

            const newTimeLeft = Math.max(0, currentTimer.timeLeft - 1);
            
            // Check for warnings
            if (newTimeLeft === 60 && currentTimer.onWarning) {
              currentTimer.onWarning();
            }
            if (newTimeLeft === 10 && currentTimer.onFinalWarning) {
              currentTimer.onFinalWarning();
            }

            // Timer completed
            if (newTimeLeft === 0) {
              // Call completion callback if provided
              if (currentTimer.onComplete) {
                try {
                  currentTimer.onComplete(currentTimer);
                } catch (error) {
                  console.error('Error in timer completion callback:', error);
                }
              }
              playSound('timer_complete');
              
              // Clear active timer
              setActiveTimerId(null);
              
              return {
                ...prev,
                [activeTimerId]: {
                  ...currentTimer,
                  isActive: false,
                  timeLeft: 0,
                  completedAt: Date.now(),
                },
              };
            }

            return {
              ...prev,
              [activeTimerId]: {
                ...currentTimer,
                timeLeft: newTimeLeft,
              },
            };
          });
        }, 1000);
      } else {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [activeTimerId, timers, playSound]);

  // Create a new timer
  const createTimer = useCallback((timerId, duration, options = {}) => {
    setTimers(prev => ({
      ...prev,
      [timerId]: {
        id: timerId,
        duration,
        timeLeft: duration,
        isActive: false,
        isPaused: false,
        startTime: null,
        pausedAt: null,
        completedAt: null,
        onComplete: options.onComplete,
        onWarning: options.onWarning,
        onFinalWarning: options.onFinalWarning,
        type: options.type || 'study',
      },
    }));
  }, []);

  // Start timer
  const startTimer = useCallback((timerId) => {
    setTimers(prev => {
      const timer = prev[timerId];
      if (!timer) return prev;

      const now = Date.now();
      const timeToResume = timer.isPaused && timer.pausedAt
        ? Math.floor((now - timer.pausedAt) / 1000)
        : 0;

      playSound('timer_start');

      return {
        ...prev,
        [timerId]: {
          ...timer,
          isActive: true,
          isPaused: false,
          startTime: timer.startTime || now,
          pausedAt: null,
        },
      };
    });
    setActiveTimerId(timerId);
  }, [playSound]);

  // Pause timer
  const pauseTimer = useCallback((timerId) => {
    setTimers(prev => {
      const timer = prev[timerId];
      if (!timer || !timer.isActive || timer.isPaused) return prev;

      playSound('timer_pause');

      return {
        ...prev,
        [timerId]: {
          ...timer,
          isActive: false,
          isPaused: true,
          pausedAt: Date.now(),
        },
      };
    });
  }, [playSound]);

  // Resume timer
  const resumeTimer = useCallback((timerId) => {
    setTimers(prev => {
      const timer = prev[timerId];
      if (!timer || !timer.isPaused) return prev;

      playSound('timer_resume');

      return {
        ...prev,
        [timerId]: {
          ...timer,
          isActive: true,
          isPaused: false,
          pausedAt: null,
        },
      };
    });
    setActiveTimerId(timerId);
  }, [playSound]);

  // Reset timer
  const resetTimer = useCallback((timerId) => {
    setTimers(prev => {
      const timer = prev[timerId];
      if (!timer) return prev;

      return {
        ...prev,
        [timerId]: {
          ...timer,
          isActive: false,
          isPaused: false,
          timeLeft: timer.duration,
          startTime: null,
          pausedAt: null,
          completedAt: null,
        },
      };
    });
    
    if (activeTimerId === timerId) {
      setActiveTimerId(null);
    }
  }, [activeTimerId]);

  // Stop timer
  const stopTimer = useCallback((timerId) => {
    resetTimer(timerId);
  }, [resetTimer]);

  // Get timer
  const getTimer = useCallback((timerId) => {
    return timers[timerId] || null;
  }, [timers]);

  // Format time helper
  const formatTime = useCallback((seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }, []);

  // Get progress percentage
  const getProgress = useCallback((timerId) => {
    const timer = timers[timerId];
    if (!timer || timer.duration === 0) return 0;
    return ((timer.duration - timer.timeLeft) / timer.duration) * 100;
  }, [timers]);

  // Get all timers
  const getAllTimers = useCallback(() => {
    return timers;
  }, [timers]);

  const value = {
    timers,
    activeTimerId,
    createTimer,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    stopTimer,
    getTimer,
    formatTime,
    getProgress,
    getAllTimers,
  };

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};

export default TimerContext;


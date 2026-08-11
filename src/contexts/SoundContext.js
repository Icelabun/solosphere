import React, { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';

const SoundContext = createContext(null);

const LEGACY_SOUND_ENABLED_KEY = 'studysphere_sound_enabled';
const LEGACY_SOUND_VOLUME_KEY = 'studysphere_sound_volume';
const SOUND_ENABLED_KEY = 'nexora_sound_enabled';
const SOUND_VOLUME_KEY = 'nexora_sound_volume';

const readStoredSoundSetting = (key, legacyKey, parse) => {
  const saved = localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
  if (saved !== null && !localStorage.getItem(key) && localStorage.getItem(legacyKey)) {
    localStorage.setItem(key, localStorage.getItem(legacyKey));
  }
  return saved !== null ? parse(saved) : null;
};

export const SoundProvider = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = readStoredSoundSetting(SOUND_ENABLED_KEY, LEGACY_SOUND_ENABLED_KEY, JSON.parse);
    return saved !== null ? saved : true;
  });
  const [volume, setVolume] = useState(() => {
    const saved = readStoredSoundSetting(SOUND_VOLUME_KEY, LEGACY_SOUND_VOLUME_KEY, parseFloat);
    return saved !== null ? saved : 0.5;
  });

  // Sound library
  const soundLibrary = {
    // Timer sounds
    timer_start: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
    timer_pause: 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3',
    timer_resume: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
    timer_complete: 'https://assets.mixkit.co/active_storage/sfx/1456/1456-preview.mp3',
    
    // Success/Reward sounds
    success: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
    reward_earned: 'https://assets.mixkit.co/active_storage/sfx/1457/1457-preview.mp3',
    xp_gained: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
    level_up: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
    achievement_unlocked: 'https://assets.mixkit.co/active_storage/sfx/1457/1457-preview.mp3',
    
    // Error/Incorrect sounds
    error: 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3',
    incorrect: 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3',
    
    // Activity sounds
    enter_dungeon: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
    complete_dungeon: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
    skill_activate: 'https://assets.mixkit.co/active_storage/sfx/2574/2574-preview.mp3',
    session_complete: 'https://assets.mixkit.co/active_storage/sfx/1456/1456-preview.mp3',
    
    // Quiz sounds
    quiz_correct: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
    quiz_incorrect: 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3',
    quiz_complete: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
    combo_high: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
    combo_medium: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
    hint: 'https://assets.mixkit.co/active_storage/sfx/2574/2574-preview.mp3',
  };

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem(SOUND_ENABLED_KEY, JSON.stringify(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem(SOUND_VOLUME_KEY, volume.toString());
  }, [volume]);

  // Audio pool to reuse Audio objects and prevent exhaustion
  const audioPoolRef = useRef([]);
  const MAX_AUDIO_POOL_SIZE = 10;

  // Play sound function
  const playSound = useCallback((soundName, options = {}) => {
    if (!soundEnabled && !options.force) {
      return;
    }

    const soundUrl = soundLibrary[soundName] || soundLibrary.error;
    if (!soundUrl) {
      console.warn(`Sound not found: ${soundName}`);
      return;
    }

    try {
      // Reuse audio from pool if available, otherwise create new one
      let audio = audioPoolRef.current.find(a => a.paused && a.readyState >= 2);
      
      if (!audio && audioPoolRef.current.length < MAX_AUDIO_POOL_SIZE) {
        audio = new Audio();
        audioPoolRef.current.push(audio);
      } else if (!audio) {
        // Reuse oldest audio in pool
        audio = audioPoolRef.current[0];
        audioPoolRef.current = audioPoolRef.current.slice(1).concat(audio);
      }

      // Set up audio
      audio.src = soundUrl;
      audio.volume = options.volume !== undefined ? options.volume : volume;
      
      audio.onerror = (error) => {
        console.error(`Error loading sound ${soundName}:`, error);
      };

      // Reset audio to beginning and play
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // Ignore autoplay errors - user interaction may be required
          if (error.name !== 'NotAllowedError') {
            console.error(`Error playing sound ${soundName}:`, error);
          }
        });
      }
    } catch (error) {
      console.error(`Error creating/playing audio for ${soundName}:`, error);
    }
  }, [soundEnabled, volume, soundLibrary]);

  // Toggle sound on/off
  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => !prev);
  }, []);

  // Set volume (0-1)
  const setSoundVolume = useCallback((newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
  }, []);

  const value = {
    soundEnabled,
    volume,
    playSound,
    toggleSound,
    setSoundVolume,
  };

  return (
    <SoundContext.Provider value={value}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
};

export default SoundContext;


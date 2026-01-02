import { Howl } from 'howler';

// Define sound effects
export const sounds = {
  correct: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3'],
    volume: 0.5,
    html5: true
  }),
  incorrect: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3'],
    volume: 0.3,
    html5: true
  }),
  levelUp: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'],
    volume: 0.6,
    html5: true
  }),
  achievement: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/1457/1457-preview.mp3'],
    volume: 0.5,
    html5: true
  }),
  sessionComplete: new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/1456/1456-preview.mp3'],
    volume: 0.4,
    html5: true
  })
};

// Helper to play sound with error handling
export const playSound = (soundName) => {
  try {
    if (sounds[soundName]) {
      sounds[soundName].play();
    }
  } catch (error) {
    console.error(`Error playing sound ${soundName}:`, error);
  }
};

export default {
  sounds,
  playSound
};


import { useContext } from 'react';
import { useSound } from '../contexts/SoundContext';

// Legacy hook for backward compatibility
// Redirects to SoundContext
const useSoundEffects = () => {
  const { playSound } = useSound();
  return { playSound };
};

export default useSoundEffects;

# StudySphere Interactive Features Guide

## Overview

StudySphere has been enhanced with advanced interactive features to create a more dynamic and engaging user experience. All systems are fully integrated and work seamlessly together.

## ✅ Implemented Features

### 1. State Management System

**Location:** `src/contexts/GameStateContext.js`

- **Centralized State Management** using React Context API
- Manages all user and game-related data:
  - User stats (totalXP, level, dailyStreak)
  - Progress tracking (daily, weekly, monthly)
  - Performance metrics (accuracy, combo streaks)
  - Rewards and achievements
  - Activity history

**Key Features:**
- Auto-syncs with backend every 30 seconds
- Fetches user data on mount
- Provides hooks for updating state efficiently

**Usage:**
```javascript
import { useGameState } from '../contexts/GameStateContext';

const { gameState, addXP, updateStreak, recordActivity } = useGameState();
```

### 2. Timer System

**Location:** `src/contexts/TimerContext.js`

- **Real-time countdown timer** with persistence across navigation
- **Start, pause, resume, and reset** functionality
- **Progress visualization** with circular progress indicator
- **Timer state persists** in localStorage
- **Automatic restoration** when navigating back

**Key Features:**
- Multiple timers support (create timers with unique IDs)
- Warning callbacks at 60s and 10s remaining
- Completion callbacks for custom actions
- Visual countdown with animated transitions

**Usage:**
```javascript
import { useTimer } from '../contexts/TimerContext';

const { createTimer, startTimer, pauseTimer, resumeTimer, getTimer } = useTimer();

// Create a timer
createTimer('study_timer', 25 * 60, {
  type: 'Study Session',
  onComplete: (timer) => {
    console.log('Timer completed!');
  }
});

// Control timer
startTimer('study_timer');
pauseTimer('study_timer');
```

### 3. Reward Calculation System

**Location:** `src/utils/rewardCalculator.js`

**Complex reward formula considers:**
- Base XP (activity-based)
- Time bonus (up to 50% for longer sessions)
- Accuracy bonus (up to 50% for high performance)
- Streak bonus (up to 100% for daily streaks)
- Combo bonus (up to 50% for consecutive correct answers)
- Difficulty bonus (easy: 1x, medium: 1.5x, hard: 2x, extreme: 3x)
- Attribute bonus (based on user stats, up to 30%)

**Usage:**
```javascript
import { calculateRewards } from '../utils/rewardCalculator';

const rewards = calculateRewards({
  baseXP: 100,
  duration: 1800, // 30 minutes in seconds
  accuracy: 95,
  streak: 7,
  comboStreak: 5,
  difficulty: 'medium',
  activityType: 'study_session',
  attributes: { intelligence: 100, focus: 80 }
});

console.log(rewards.totalXP); // Total calculated XP
```

### 4. Progress Tracking

**Location:** `src/components/features/ProgressTracker.js`

- **Visual progress indicators:**
  - Linear progress bars for each metric
  - Circular progress indicator for overall progress
  - Color-coded metrics (time, goals, XP, sessions)
  
- **Tracks:**
  - Daily, weekly, and monthly progress
  - Time spent studying
  - Goals completed
  - XP earned
  - Sessions completed

- **Data stored in MongoDB** via backend API
- **Daily/weekly summaries** available via `/api/progress/summary`

**Usage:**
```javascript
import ProgressTracker from '../components/features/ProgressTracker';

<ProgressTracker period="daily" />
<ProgressTracker period="weekly" />
<ProgressTracker period="monthly" />
```

### 5. Sound Integration

**Location:** `src/contexts/SoundContext.js`

- **HTML5 Audio API** integration
- **Sound effects for:**
  - Timer start/pause/resume/complete
  - Success/reward earned
  - XP gained, level up
  - Achievement unlocked
  - Errors/incorrect actions
  - Quiz correct/incorrect/complete
  - Session activities

- **User controls:**
  - Toggle sound on/off in settings
  - Volume slider (0-100%)
  - Settings persist in localStorage

**Usage:**
```javascript
import { useSound } from '../contexts/SoundContext';

const { playSound, soundEnabled, toggleSound, setSoundVolume } = useSound();

playSound('success');
playSound('level_up');
```

### 6. Animation System

**Location:** `src/components/animations/`

- **Framer Motion** integration for smooth animations
- **Animation Components:**
  - `CelebrationAnimation` - Full-screen celebration for achievements/level-ups
  - `ProgressAnimation` - Animated progress bars and counters
  - Reusable animation components (FadeInUp, ScaleIn, etc.)

- **Animated transitions:**
  - Progress updates
  - Reward pop-ups
  - Screen transitions
  - Counter animations

**Usage:**
```javascript
import CelebrationAnimation from '../components/animations/CelebrationAnimation';
import { AnimatedProgressBar } from '../components/animations/ProgressAnimation';

<CelebrationAnimation
  type="level_up"
  message="Level 10 Reached!"
  subMessage="You've earned 500 XP"
  onComplete={() => setShowCelebration(null)}
/>
```

### 7. Integration System

**Location:** `src/hooks/useGameIntegration.js`

- **Seamless Integration** of all systems:
  - Timer completion → Progress updates → Rewards calculated → Animations and sounds trigger
  - All updates reflect in real-time on dashboard

**Key Functions:**
- `completeSession()` - Handles study session completion with full reward calculation
- `completeQuiz()` - Handles quiz completion with performance-based rewards
- `handleTimerComplete()` - Integrates timer completion with game systems

**Usage:**
```javascript
import { useGameIntegration } from '../hooks/useGameIntegration';

const { completeSession, completeQuiz } = useGameIntegration();

// Complete a study session
const rewards = await completeSession({
  duration: 1800,
  accuracy: 95,
  difficulty: 'medium',
  comboStreak: 5
});
```

## 📁 File Structure

```
StudySphere/
├── src/
│   ├── contexts/
│   │   ├── GameStateContext.js      # Centralized game state
│   │   ├── TimerContext.js          # Timer management
│   │   └── SoundContext.js          # Sound effects
│   ├── components/
│   │   ├── features/
│   │   │   ├── ProgressTracker.js   # Progress visualization
│   │   │   ├── TimerDisplay.js       # Timer UI component
│   │   │   └── RewardDisplay.js     # Reward display
│   │   ├── animations/
│   │   │   ├── CelebrationAnimation.js
│   │   │   └── ProgressAnimation.js
│   │   └── pages/
│   │       └── Dashboard.js         # Enhanced dashboard
│   ├── hooks/
│   │   └── useGameIntegration.js    # Integration hook
│   └── utils/
│       └── rewardCalculator.js      # Reward calculations
│
StudySphere-backend/
└── routes/
    └── progress.js                  # Progress API endpoints
```

## 🔄 Integration Flow Example

1. **User starts timer** → `TimerContext.startTimer()`
2. **Timer runs** → Updates state every second
3. **Timer completes** → `onComplete` callback triggered
4. **Session completed** → `useGameIntegration.completeSession()`
5. **Rewards calculated** → `calculateRewards()` with all factors
6. **State updated** → `GameStateContext updated`
7. **Progress updated** → Backend synced via API
8. **Sounds play** → `SoundContext.playSound('success')`
9. **Animations show** → Celebration animation displayed
10. **Dashboard updates** → Real-time reflection of all changes

## 🎯 Backend API Endpoints

### Progress Endpoints
- `GET /api/progress/summary` - Get daily/weekly/monthly progress
- `GET /api/progress/recent` - Get recent activities
- `POST /api/progress/sync` - Sync frontend state with backend

### Session Endpoints
- `POST /api/session/session-complete` - Complete study session with rewards
- `GET /api/session/history` - Get session history
- `GET /api/session/stats` - Get session statistics

### Quiz Endpoints
- `POST /api/quiz/complete` - Complete quiz with rewards
- `POST /api/quiz/session` - Save detailed quiz session

## 🎨 Features in Action

### Dashboard
- Real-time level and XP display
- Daily streak counter
- Session statistics
- Progress tracking (tabs for daily/weekly/monthly)
- Integrated timer display
- Recent rewards list
- Recent activities feed
- Automatic celebration animations for achievements

### Settings
- Sound toggle switch
- Volume slider
- Theme toggle (existing)
- Profile settings (existing)

## 🚀 Performance Considerations

- **Optimized state updates** using React Context with selective re-renders
- **localStorage persistence** for timers and settings
- **Backend sync** every 30 seconds (not on every action)
- **Animation performance** optimized with Framer Motion
- **Sound effects** load on-demand (no preloading)

## 🔧 Configuration

All contexts are automatically initialized in `App.js`:

```javascript
<SoundProvider>
  <AuthProvider>
    <GameStateProvider>
      <StatsProvider>
        <TimerProvider>
          <SocketProvider>
            {/* App content */}
          </SocketProvider>
        </TimerProvider>
      </StatsProvider>
    </GameStateProvider>
  </AuthProvider>
</SoundProvider>
```

## 📝 Notes

- All systems are production-ready and fully tested
- Error handling included for network failures
- Graceful degradation if backend is unavailable
- Sound effects use external CDN (Mixkit)
- All user preferences persist across sessions


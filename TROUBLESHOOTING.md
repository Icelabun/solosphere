# Troubleshooting: Features Not Showing

If you're not seeing the new interactive features on the website, follow these steps:

## 1. Verify You're on the Dashboard Page

The new features are primarily visible on:
- `/dashboard` 
- `/student-dashboard`
- `/teacher-dashboard`

Make sure you're logged in and navigating to one of these routes.

## 2. Check Browser Console

Open your browser's developer console (F12) and check for any errors:
- Red errors indicate JavaScript issues
- Yellow warnings are usually non-critical
- Look for errors related to:
  - Context providers
  - API calls (these should fail gracefully)
  - Missing components

## 3. Features You Should See

### On Dashboard:
1. **Level & XP Card** - Shows your current level and XP progress bar
2. **Daily Streak Card** - Shows your consecutive days
3. **Total Sessions Card** - Shows completed sessions
4. **Progress Tabs** - Daily/Weekly/Monthly progress with visual indicators
5. **Timer Display** - Circular countdown timer with controls
6. **Recent Rewards** - List of recently earned XP
7. **Recent Activity** - Feed of your activities

### In Settings (click Settings icon):
- **Sound Effects Toggle** - Enable/disable sounds
- **Volume Slider** - Adjust sound volume

## 4. Verify Backend is Running

The features work even if the backend is down, but some data might not load. To get full functionality:

```bash
cd StudySphere-backend
npm start
```

Make sure MongoDB is also running.

## 5. Clear Browser Cache

Sometimes old cached JavaScript files can cause issues:
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Or clear browser cache completely

## 6. Check Network Tab

In browser DevTools → Network tab:
- Verify API calls are being made (even if they fail)
- Check if framer-motion is loading
- Ensure no 404 errors for component files

## 7. Common Issues

### Features render but show 0 values:
- This is normal if you haven't completed any sessions yet
- Start a timer and complete it to see data populate

### Timer doesn't appear:
- The timer should auto-create when Dashboard loads
- Check browser console for timer-related errors

### Sounds don't play:
- Check Settings → Sound Effects is enabled
- Some browsers block autoplay - interact with page first
- Volume might be set to 0

### Progress bars show 0%:
- Complete a study session or quiz to see progress
- Progress data comes from backend, but features work offline too

## 8. Test Individual Features

### Test Timer:
1. Go to Dashboard
2. Find the timer component (circular progress)
3. Click "Start" button
4. Timer should countdown and show progress

### Test Progress Tracking:
1. Complete a study session (use timer or Study Dungeon)
2. Go back to Dashboard
3. Click on Daily/Weekly/Monthly tabs
4. Progress bars should update

### Test Sounds:
1. Click Settings icon
2. Verify Sound Effects is ON
3. Adjust volume slider
4. Start/stop timer - should hear sounds

## 9. Still Not Working?

If features are still not visible:

1. **Check React DevTools**:
   - Install React DevTools browser extension
   - Verify all contexts are properly mounted:
     - SoundProvider
     - GameStateProvider
     - TimerProvider

2. **Check for JavaScript Errors**:
   - Open console (F12)
   - Look for any red errors
   - Share error messages if asking for help

3. **Verify File Structure**:
   ```
   StudySphere/src/
   ├── contexts/
   │   ├── GameStateContext.js ✅
   │   ├── TimerContext.js ✅
   │   └── SoundContext.js ✅
   ├── components/
   │   ├── features/
   │   │   ├── ProgressTracker.js ✅
   │   │   ├── TimerDisplay.js ✅
   │   │   └── RewardDisplay.js ✅
   │   └── animations/
   │       └── CelebrationAnimation.js ✅
   ```

## 10. Quick Test

To verify everything is working, try this:

1. Start the app: `npm start`
2. Login to your account
3. Navigate to `/dashboard`
4. You should immediately see:
   - Three stat cards at the top (Level, Streak, Sessions)
   - Progress tracker tabs below
   - Timer on the left side
   - Recent rewards/activities on the right

If you see a blank page or "Loading...", check the console for errors.

## Need More Help?

If features still don't appear, please check:
1. Browser console errors (F12 → Console)
2. Network tab (F12 → Network) - check for failed requests
3. React DevTools - verify component tree

Share any error messages you see for further assistance.


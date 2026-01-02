/**
 * Advanced Reward Calculation System
 * Calculates rewards based on multiple factors:
 * - User activity
 * - Completion time
 * - Streak bonuses
 * - Accuracy/performance metrics
 */

export const calculateRewards = (params) => {
  const {
    baseXP = 0,
    duration = 0, // in seconds
    accuracy = 100, // percentage
    streak = 0,
    comboStreak = 0,
    difficulty = 'medium',
    activityType = 'study_session',
    performanceBonus = 0,
    timeBonus = 0,
    attributes = {}, // user attributes (intelligence, focus, etc.)
  } = params;

  // Base calculation
  let totalRewards = {
    baseXP: 0,
    timeBonus: 0,
    accuracyBonus: 0,
    streakBonus: 0,
    comboBonus: 0,
    difficultyBonus: 0,
    attributeBonus: 0,
    performanceBonus: 0,
    totalXP: 0,
    coins: 0,
  };

  // 1. Base XP (from activity type)
  totalRewards.baseXP = baseXP || calculateBaseXP(activityType, duration);

  // 2. Time-based bonus
  // Longer sessions get bonus, but with diminishing returns
  const timeMultiplier = calculateTimeBonus(duration);
  totalRewards.timeBonus = Math.floor(totalRewards.baseXP * timeMultiplier);

  // 3. Accuracy/Performance bonus
  // Higher accuracy = more bonus (0-50% bonus)
  const accuracyMultiplier = accuracy / 200; // 0.5 max
  totalRewards.accuracyBonus = Math.floor(totalRewards.baseXP * accuracyMultiplier);

  // 4. Streak bonus
  // Daily streak gives up to 100% bonus
  const streakMultiplier = Math.min(streak * 0.05, 1.0); // 5% per day, max 100%
  totalRewards.streakBonus = Math.floor(totalRewards.baseXP * streakMultiplier);

  // 5. Combo streak bonus
  // Consecutive correct answers (up to 50% bonus)
  const comboMultiplier = Math.min(comboStreak * 0.02, 0.5); // 2% per combo, max 50%
  totalRewards.comboBonus = Math.floor(totalRewards.baseXP * comboMultiplier);

  // 6. Difficulty bonus
  const difficultyMultipliers = {
    easy: 1.0,
    medium: 1.5,
    hard: 2.0,
    extreme: 3.0,
  };
  const difficultyBonus = (difficultyMultipliers[difficulty] || 1.0) - 1.0;
  totalRewards.difficultyBonus = Math.floor(totalRewards.baseXP * difficultyBonus);

  // 7. Attribute bonuses (from user stats)
  let attributeBonusMultiplier = 0;
  if (attributes.intelligence) {
    attributeBonusMultiplier += attributes.intelligence / 1000; // Up to 10% per 100 intelligence
  }
  if (attributes.focus) {
    attributeBonusMultiplier += attributes.focus / 1500; // Up to 6.67% per 100 focus
  }
  if (attributes.persistence) {
    attributeBonusMultiplier += attributes.persistence / 2000; // Up to 5% per 100 persistence
  }
  totalRewards.attributeBonus = Math.floor(totalRewards.baseXP * Math.min(attributeBonusMultiplier, 0.3)); // Max 30%

  // 8. Performance bonus (external)
  totalRewards.performanceBonus = performanceBonus || 0;

  // Calculate total XP
  totalRewards.totalXP = Math.floor(
    totalRewards.baseXP +
    totalRewards.timeBonus +
    totalRewards.accuracyBonus +
    totalRewards.streakBonus +
    totalRewards.comboBonus +
    totalRewards.difficultyBonus +
    totalRewards.attributeBonus +
    totalRewards.performanceBonus
  );

  // Calculate coins (10% of XP, rounded)
  totalRewards.coins = Math.floor(totalRewards.totalXP * 0.1);

  return totalRewards;
};

/**
 * Calculate base XP based on activity type and duration
 */
const calculateBaseXP = (activityType, duration) => {
  const minutes = duration / 60;
  
  const baseRates = {
    study_session: 10, // 10 XP per minute
    quiz: 15, // 15 XP per question
    flashcard: 5, // 5 XP per card
    quest: 50, // 50 XP per quest
    achievement: 100, // 100 XP per achievement
    daily_login: 25, // 25 XP per login
  };

  if (activityType === 'quiz' || activityType === 'flashcard') {
    // For quiz/flashcard, duration might represent number of items
    return baseRates[activityType] || baseRates.study_session;
  }

  // For time-based activities
  return Math.floor(minutes * (baseRates[activityType] || baseRates.study_session));
};

/**
 * Calculate time bonus multiplier
 * Rewards longer sessions with diminishing returns
 */
const calculateTimeBonus = (duration) => {
  const minutes = duration / 60;
  
  if (minutes < 5) return 0; // No bonus for very short sessions
  if (minutes < 15) return 0.1; // 10% bonus
  if (minutes < 30) return 0.2; // 20% bonus
  if (minutes < 60) return 0.3; // 30% bonus
  if (minutes < 120) return 0.4; // 40% bonus
  return 0.5; // 50% bonus max for 2+ hours
};

/**
 * Calculate level from total XP
 */
export const calculateLevel = (totalXP) => {
  return Math.floor(Math.sqrt(totalXP / 100)) + 1;
};

/**
 * Calculate XP needed for next level
 */
export const calculateXPForNextLevel = (currentLevel) => {
  return Math.pow(currentLevel, 2) * 100;
};

/**
 * Calculate progress to next level (0-1)
 */
export const calculateLevelProgress = (totalXP, currentLevel) => {
  const xpForCurrentLevel = Math.pow(currentLevel - 1, 2) * 100;
  const xpForNextLevel = Math.pow(currentLevel, 2) * 100;
  const xpInCurrentLevel = totalXP - xpForCurrentLevel;
  const xpNeededForNext = xpForNextLevel - xpForCurrentLevel;
  
  return Math.min(xpInCurrentLevel / xpNeededForNext, 1);
};

/**
 * Format reward breakdown for display
 */
export const formatRewardBreakdown = (rewards) => {
  const breakdown = [];
  
  if (rewards.baseXP > 0) {
    breakdown.push({ label: 'Base XP', value: rewards.baseXP, color: '#4CAF50' });
  }
  if (rewards.timeBonus > 0) {
    breakdown.push({ label: 'Time Bonus', value: `+${rewards.timeBonus}`, color: '#2196F3' });
  }
  if (rewards.accuracyBonus > 0) {
    breakdown.push({ label: 'Accuracy Bonus', value: `+${rewards.accuracyBonus}`, color: '#FF9800' });
  }
  if (rewards.streakBonus > 0) {
    breakdown.push({ label: 'Streak Bonus', value: `+${rewards.streakBonus}`, color: '#9C27B0' });
  }
  if (rewards.comboBonus > 0) {
    breakdown.push({ label: 'Combo Bonus', value: `+${rewards.comboBonus}`, color: '#E91E63' });
  }
  if (rewards.difficultyBonus > 0) {
    breakdown.push({ label: 'Difficulty Bonus', value: `+${rewards.difficultyBonus}`, color: '#F44336' });
  }
  if (rewards.attributeBonus > 0) {
    breakdown.push({ label: 'Attribute Bonus', value: `+${rewards.attributeBonus}`, color: '#00BCD4' });
  }
  if (rewards.performanceBonus > 0) {
    breakdown.push({ label: 'Performance Bonus', value: `+${rewards.performanceBonus}`, color: '#795548' });
  }
  
  return breakdown;
};

export default {
  calculateRewards,
  calculateLevel,
  calculateXPForNextLevel,
  calculateLevelProgress,
  formatRewardBreakdown,
};


import React, { useEffect, useMemo, useState, useRef } from 'react';
import { Box, Container, Grid, Typography, LinearProgress, Paper, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGameState } from '../../contexts/GameStateContext';
import { useSound } from '../../contexts/SoundContext';
import { useToast } from '../../contexts/ToastContext';
import { calculateLevelProgress, calculateLevel } from '../../utils/rewardCalculator';
import LevelUpModal from '../animations/LevelUpModal';
import DungeonRewardPanel from '../features/DungeonRewardPanel';

const sampleQuestions = [
  { q: 'Which keyword declares a constant in JavaScript?', options: ['let', 'var', 'const', 'static'], answer: 2 },
  { q: 'What is 2 + 2 * 3 ?', options: ['8', '12', '10', '6'], answer: 0 },
  { q: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Map', 'Set'], answer: 1 },
];

const HPBar = ({ label, value, color }) => (
  <Box sx={{ width: '100%' }}>
    <Typography variant="caption" sx={{ mb: 0.5 }}>{label}</Typography>
    <LinearProgress variant="determinate" value={Math.max(0, Math.min(100, value))} sx={{ height: 10, borderRadius: 2, background: 'rgba(255,255,255,0.04)', '& .MuiLinearProgress-bar': { background: color } }} />
  </Box>
);

const XPBar = ({ currentXP, currentLevel }) => {
  const progress = calculateLevelProgress(currentXP, currentLevel) * 100;
  const nextLevelXP = Math.pow(currentLevel, 2) * 100;
  const prevLevelXP = Math.pow(currentLevel - 1, 2) * 100;
  const xpInLevel = currentXP - prevLevelXP;

  return (
    <Box sx={{ mt: 2, mb: 1 }}>
      <Typography variant="caption" color="text.secondary">Progress to Level {currentLevel + 1}</Typography>
      <LinearProgress
        variant="determinate"
        value={Math.max(0, Math.min(100, progress))}
        sx={{ height: 12, borderRadius: 6, mt: 1, background: 'rgba(255,255,255,0.08)', '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg, #4CAAFF, #8B5CF6)' } }}
      />
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        {xpInLevel}/{nextLevelXP - prevLevelXP} XP
      </Typography>
    </Box>
  );
};

const VictoryDialog = ({ open, stats, onNext }) => (
  <Dialog open={open} onClose={onNext} fullWidth maxWidth="sm">
    <DialogTitle>Victory!</DialogTitle>
    <DialogContent>
      <Typography variant="body1" sx={{ mb: 1 }}>You defeated the boss.</Typography>
      <Typography variant="body2">Damage dealt: {stats.damage}</Typography>
      <Typography variant="body2">XP earned: {stats.xp}</Typography>
      <Typography variant="body2">Coins: {stats.coins}</Typography>
    </DialogContent>
    <DialogActions>
      <Button onClick={onNext} variant="contained">Claim Rewards & Next Floor</Button>
    </DialogActions>
  </Dialog>
);

const DefeatDialog = ({ open, stats, onRetry, onExit }) => (
  <Dialog open={open} onClose={onExit} fullWidth maxWidth="sm">
    <DialogTitle>Defeat</DialogTitle>
    <DialogContent>
      <Typography variant="body1" sx={{ mb: 1 }}>You were defeated.</Typography>
      <Typography variant="body2">Damage taken: {stats.damageTaken}</Typography>
      <Typography variant="body2">Streak: {stats.streak}</Typography>
    </DialogContent>
    <DialogActions>
      <Button onClick={onRetry} variant="outlined">Retry Floor</Button>
      <Button onClick={onExit} variant="contained">Exit to Dashboard</Button>
    </DialogActions>
  </Dialog>
);

const DungeonPlay = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { gameState, awardDungeonRewards } = useGameState();
  const { playSound } = useSound();
  const { push } = useToast();
  const stage = state?.stage || { id: 'floor-1', title: 'Unknown Floor', xp: 120, coins: 50 };

  const [playerHP, setPlayerHP] = useState(100);
  const [bossHP, setBossHP] = useState(stage.id === 'floor-3' ? 160 : 120);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [comboStreak, setComboStreak] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(90);
  const [battleStatus, setBattleStatus] = useState('active');
  const [damageDealt, setDamageDealt] = useState(0);

  const [rewardPanelOpen, setRewardPanelOpen] = useState(false);
  const [rewardDetails, setRewardDetails] = useState(null);
  const [levelUpOpen, setLevelUpOpen] = useState(false);
  const [levelUpInfo, setLevelUpInfo] = useState({ fromLevel: gameState.level, toLevel: gameState.level, bonusCoins: 0 });
  const [postLevelUpRedirect, setPostLevelUpRedirect] = useState(null);
  const [rewardsApplied, setRewardsApplied] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [showDefeat, setShowDefeat] = useState(false);

  const questions = useMemo(() => sampleQuestions, []);
  const timerRef = useRef(null);

  useEffect(() => {
    if (battleStatus !== 'active') return;
    timerRef.current = setInterval(() => {
      setTimeRemaining((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          // decide by hp
          if (bossHP <= 0) {
            setBattleStatus('victory');
            setShowVictory(true);
          } else {
            setBattleStatus('defeat');
            setShowDefeat(true);
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [battleStatus, bossHP]);

  useEffect(() => {
    if (playerHP <= 0 && battleStatus !== 'defeat') {
      setBattleStatus('defeat');
      setShowDefeat(true);
      playSound('error', { volume: 0.6 });
    }
    if (bossHP <= 0 && battleStatus !== 'victory') {
      setBattleStatus('victory');
      setShowVictory(true);
      playSound('success', { volume: 0.75 });
    }
  }, [playerHP, bossHP, battleStatus, playSound]);

  const handleAnswer = (selectedIndex) => {
    if (battleStatus !== 'active') return;
    const q = questions[currentQuestionIndex % questions.length];
    const correct = selectedIndex === q.answer;
    if (correct) {
      const damage = 12 + comboStreak * 2;
      setBossHP((h) => Math.max(0, h - damage));
      setDamageDealt((d) => d + damage);
      setComboStreak((c) => c + 1);
    } else {
      const dmg = 10;
      setPlayerHP((h) => Math.max(0, h - dmg));
      setComboStreak(0);
    }
    setCurrentQuestionIndex((i) => i + 1);
  };

  const calculateRewards = () => {
    const baseXP = stage.xp || 120;
    const comboBonus = Math.floor(baseXP * Math.min(comboStreak * 0.05, 0.5));
    const totalXP = baseXP + comboBonus;
    const coins = stage.coins || 50;
    const keys = stage.id === 'floor-3' ? 1 : 0;
    const items = {
      dungeonKeys: keys,
      streakFreeze: stage.id === 'floor-3' ? 1 : 0,
    };

    return {
      baseXP,
      comboBonus,
      totalXP,
      coins,
      keys,
      item: stage.id === 'floor-3' ? 'Streak Freeze' : 'Dungeon Key',
      items,
    };
  };

  useEffect(() => {
    if (battleStatus === 'victory' && rewardDetails === null) {
      const foundRewards = calculateRewards();
      setRewardDetails(foundRewards);
      setRewardPanelOpen(true);
    }
  }, [battleStatus, rewardDetails, comboStreak]);

  useEffect(() => {
    if (levelUpOpen) {
      playSound('level_up', { volume: 0.85 });
    }
  }, [levelUpOpen, playSound]);

  const applyRewards = (redirectPath) => {
    if (!rewardDetails || rewardsApplied) return;
    setRewardsApplied(true);

    const previousLevel = gameState.level;
    const updatedXP = gameState.totalXP + rewardDetails.totalXP;
    const nextLevel = calculateLevel(updatedXP);

    awardDungeonRewards({
      totalXP: rewardDetails.totalXP,
      coins: rewardDetails.coins,
      items: rewardDetails.items,
    });

    setRewardDetails(null);
    setRewardPanelOpen(false);
    setShowVictory(false);

    push(`Rewards claimed: +${rewardDetails.totalXP} XP, +${rewardDetails.coins} coins`, { type: 'success' });

    if (nextLevel > previousLevel) {
      setLevelUpInfo({ fromLevel: previousLevel, toLevel: nextLevel, bonusCoins: rewardDetails.coins });
      setPostLevelUpRedirect(redirectPath);
      setLevelUpOpen(true);
      playSound('level_up', { volume: 0.85 });
      return;
    }

    navigate(redirectPath);
  };

  const handleRewardClaim = () => applyRewards('/dashboard');
  const handleRewardNext = () => applyRewards('/study-dungeon');

  const handleClaimNext = () => {
    setShowVictory(false);
    setRewardPanelOpen(true);
  };

  const handleLevelUpClose = () => {
    setLevelUpOpen(false);
    if (postLevelUpRedirect) {
      navigate(postLevelUpRedirect);
      setPostLevelUpRedirect(null);
    }
  };

  const handleRetry = () => {
    setShowDefeat(false);
    setPlayerHP(100);
    setBossHP(stage.id === 'floor-3' ? 160 : 120);
    setComboStreak(0);
    setCurrentQuestionIndex(0);
    setTimeRemaining(90);
    setBattleStatus('active');
  };

  const handleExit = () => navigate('/dashboard');

  const currentQuestion = questions[currentQuestionIndex % questions.length];

  return (
    <Box sx={{ minHeight: '80vh', py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: 'primary.light', fontWeight: 800 }}>BATTLE</Typography>
        <Typography variant="h5" sx={{ fontWeight: 900, mb: 2 }}>{stage.title}</Typography>
        <XPBar currentXP={gameState.totalXP} currentLevel={gameState.level} />

        <Paper sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Box sx={{ width: '45%' }}>
                  <HPBar label="Player" value={playerHP} color="#34D399" />
                </Box>
                <Box sx={{ width: '45%' }}>
                  <HPBar label="Boss" value={(bossHP / (stage.id === 'floor-3' ? 160 : 120)) * 100} color="#F87171" />
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Typography variant="body2">Time: {timeRemaining}s</Typography>
                <Typography variant="body2">Streak: {comboStreak}</Typography>
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ mt: 3 }}>
            <Grid item xs={12} md={5}>
              <Box sx={{ bgcolor: 'rgba(255,255,255,0.02)', p: 2, borderRadius: 1, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <motion.div animate={{ x: battleStatus === 'active' ? 0 : 0 }}>
                  <Box sx={{ width: 140, height: 160, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="h6">Player</Typography>
                  </Box>
                </motion.div>
              </Box>
            </Grid>

            <Grid item xs={12} md={7}>
              <Box sx={{ p: 2 }}>
                <Paper sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <Typography variant="subtitle1" sx={{ mb: 1 }}>{currentQuestion.q}</Typography>
                  <Grid container spacing={2}>
                    {currentQuestion.options.map((opt, idx) => (
                      <Grid item xs={12} sm={6} key={opt}>
                        <Button fullWidth variant="outlined" onClick={() => handleAnswer(idx)} sx={{ textTransform: 'none' }}>{opt}</Button>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        <VictoryDialog open={showVictory} stats={{ damage: damageDealt, xp: rewardDetails?.totalXP || 120, coins: rewardDetails?.coins || 50 }} onNext={handleClaimNext} />
        <DefeatDialog open={showDefeat} stats={{ damageTaken: 100 - playerHP, streak: comboStreak }} onRetry={handleRetry} onExit={handleExit} />
        <DungeonRewardPanel open={rewardPanelOpen} reward={rewardDetails || { baseXP: 0, comboBonus: 0, totalXP: 0, coins: 0, keys: 0, item: '' }} onClaim={handleRewardClaim} onNext={handleRewardNext} />
        <LevelUpModal open={levelUpOpen} fromLevel={levelUpInfo.fromLevel} toLevel={levelUpInfo.toLevel} bonusCoins={levelUpInfo.bonusCoins} onClose={handleLevelUpClose} />
      </Container>
    </Box>
  );
};

export default DungeonPlay;

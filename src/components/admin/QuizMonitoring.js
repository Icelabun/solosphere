import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useSocket } from '../../contexts/SocketContext';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Admin Quiz Monitoring Component
 * Real-time dashboard for monitoring all active quiz sessions
 */
const QuizMonitoring = () => {
  const { socket, connected } = useSocket();
  const [activeSessions, setActiveSessions] = useState([]);
  const [completedSessions, setCompletedSessions] = useState([]);
  const [stats, setStats] = useState({
    totalActive: 0,
    totalCompleted: 0,
    avgAccuracy: 0,
    totalXP: 0,
  });

  useEffect(() => {
    if (!socket || !connected) return;

    // Join admin monitoring room (admins join as a group)
    const socketInstance = socket;
    socketInstance.emit('joinGroup', 'admin_quiz_monitor');

    // Listen for quiz session events
    socket.on('quizSessionStarted', handleSessionStart);
    socket.on('quizProgressUpdate', handleProgressUpdate);
    socket.on('quizAnswerUpdate', handleAnswerUpdate);
    socket.on('quizSessionCompleted', handleSessionComplete);
    socket.on('quizSessionEnded', handleSessionEnd);

    return () => {
      socket.off('quizSessionStarted', handleSessionStart);
      socket.off('quizProgressUpdate', handleProgressUpdate);
      socket.off('quizAnswerUpdate', handleAnswerUpdate);
      socket.off('quizSessionCompleted', handleSessionComplete);
      socket.off('quizSessionEnded', handleSessionEnd);
    };
  }, [socket, connected]);

  const handleSessionStart = (data) => {
    const newSession = {
      sessionId: data.sessionId,
      userId: data.userId,
      username: data.username,
      topic: data.topic,
      difficulty: data.difficulty,
      targetQuestions: data.targetQuestions,
      currentQuestion: 0,
      score: 0,
      comboStreak: 0,
      startedAt: data.timestamp,
    };
    setActiveSessions(prev => [...prev, newSession]);
    updateStats();
  };

  const handleProgressUpdate = (data) => {
    setActiveSessions(prev =>
      prev.map(session =>
        session.sessionId === data.sessionId
          ? { ...session, currentQuestion: data.questionNumber }
          : session
      )
    );
  };

  const handleAnswerUpdate = (data) => {
    setActiveSessions(prev =>
      prev.map(session => {
        if (session.sessionId === data.sessionId) {
          const newScore = data.isCorrect ? session.score + 1 : session.score;
          return {
            ...session,
            score: newScore,
            comboStreak: data.comboStreak,
            lastAnswer: {
              isCorrect: data.isCorrect,
              timeToAnswer: data.timeToAnswer,
              timestamp: data.timestamp,
            },
          };
        }
        return session;
      })
    );
    updateStats();
  };

  const handleSessionComplete = (data) => {
    const completed = {
      ...data,
      completedAt: data.timestamp,
    };
    
    setCompletedSessions(prev => [completed, ...prev.slice(0, 9)]); // Keep last 10
    setActiveSessions(prev => prev.filter(s => s.sessionId !== data.sessionId));
    updateStats();
  };

  const handleSessionEnd = (data) => {
    setActiveSessions(prev => prev.filter(s => s.sessionId !== data.sessionId));
    updateStats();
  };

  const updateStats = () => {
    setStats({
      totalActive: activeSessions.length,
      totalCompleted: completedSessions.length,
      avgAccuracy:
        completedSessions.length > 0
          ? completedSessions.reduce(
              (sum, s) => sum + (s.accuracy || 0),
              0
            ) / completedSessions.length
          : 0,
      totalXP:
        completedSessions.reduce((sum, s) => sum + (s.xpEarned || 0), 0),
    });
  };

  useEffect(() => {
    updateStats();
  }, [activeSessions, completedSessions]);

  if (!connected) {
    return (
      <Alert severity="warning">
        Not connected to real-time monitoring. Please check your connection.
      </Alert>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Real-Time Quiz Monitoring
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Monitor all active quiz sessions in real-time
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h4" color="primary">
                {stats.totalActive}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active Sessions
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h4" color="success.main">
                {stats.totalCompleted}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completed Today
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h4" color="warning.main">
                {stats.avgAccuracy.toFixed(1)}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Accuracy
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h4" color="info.main">
                {stats.totalXP}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total XP Earned
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Active Sessions */}
      <Paper sx={{ mb: 3, p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Active Quiz Sessions ({activeSessions.length})
        </Typography>
        {activeSessions.length === 0 ? (
          <Alert severity="info">No active quiz sessions</Alert>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>User</TableCell>
                  <TableCell>Topic</TableCell>
                  <TableCell>Difficulty</TableCell>
                  <TableCell>Progress</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Combo</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <AnimatePresence>
                  {activeSessions.map((session) => {
                    const progress =
                      (session.currentQuestion / session.targetQuestions) * 100;
                    return (
                      <motion.tr
                        key={session.sessionId}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        component={TableRow}
                      >
                        <TableCell>{session.username || session.userId}</TableCell>
                        <TableCell>
                          <Chip label={session.topic} size="small" />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={session.difficulty}
                            size="small"
                            color={
                              session.difficulty === 'hard'
                                ? 'error'
                                : session.difficulty === 'medium'
                                ? 'warning'
                                : 'success'
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={progress}
                              sx={{ flex: 1, height: 8 }}
                            />
                            <Typography variant="body2">
                              {session.currentQuestion}/{session.targetQuestions}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {session.score}/{session.currentQuestion}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {session.comboStreak > 0 ? (
                            <Chip
                              label={`${session.comboStreak}x 🔥`}
                              size="small"
                              color="secondary"
                            />
                          ) : (
                            <Typography variant="body2">-</Typography>
                          )}
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Recently Completed Sessions */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Recently Completed Sessions
        </Typography>
        {completedSessions.length === 0 ? (
          <Alert severity="info">No completed sessions yet</Alert>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>User</TableCell>
                  <TableCell>Topic</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Accuracy</TableCell>
                  <TableCell>XP</TableCell>
                  <TableCell>Completed</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {completedSessions.map((session) => (
                  <TableRow key={session.sessionId}>
                    <TableCell>{session.username || session.userId}</TableCell>
                    <TableCell>
                      <Chip label={session.topic} size="small" />
                    </TableCell>
                    <TableCell>
                      {session.score}/{session.totalQuestions}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${(session.accuracy || 0).toFixed(1)}%`}
                        size="small"
                        color={
                          session.accuracy >= 80
                            ? 'success'
                            : session.accuracy >= 60
                            ? 'warning'
                            : 'error'
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="primary">
                        +{session.xpEarned || 0}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption">
                        {new Date(session.completedAt).toLocaleTimeString()}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
};

export default QuizMonitoring;


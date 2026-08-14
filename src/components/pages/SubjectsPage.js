import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
  LinearProgress,
  Stack,
} from '@mui/material';

const streamData = [
  {
    title: 'Natural Science',
    accent: '#14BF96',
    description: 'Core STEM mastery for physics, chemistry, biology, and mathematics.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'ICT'],
    progress: 78,
  },
  {
    title: 'Social Science',
    accent: '#1865F2',
    description: 'Humanities and civic understanding for history, geography, and economics.',
    subjects: ['History', 'Geography', 'Economics', 'Civics', 'English'],
    progress: 64,
  },
  {
    title: 'Business',
    accent: '#FFB800',
    description: 'Practical entrepreneurship and business problem-solving skills.',
    subjects: ['Accounting', 'Business Studies', 'Economics', 'English'],
    progress: 52,
  },
];

const SubjectsPage = () => (
  <Container maxWidth="lg" sx={{ py: 5 }}>
    <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.5 }}>
      CURRICULUM
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 900, mb: 3 }}>
      Your learning pathways
    </Typography>

    <Grid container spacing={3}>
      {streamData.map((stream) => (
        <Grid item xs={12} md={4} key={stream.title}>
          <Paper
            sx={{
              p: 3,
              height: '100%',
              borderRadius: 3,
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>{stream.title}</Typography>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: stream.accent,
                  boxShadow: `0 0 18px ${stream.accent}`,
                }}
              />
            </Box>

            <Typography variant="body2" sx={{ color: 'var(--text-secondary)', mb: 2 }}>
              {stream.description}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', mb: 2 }}>
              {stream.subjects.map((subject) => (
                <Chip key={subject} label={subject} size="small" sx={{ mb: 1 }} />
              ))}
            </Stack>

            <Typography variant="caption" sx={{ color: 'var(--text-secondary)' }}>
              Mastery progress
            </Typography>
            <LinearProgress
              variant="determinate"
              value={stream.progress}
              sx={{
                height: 10,
                borderRadius: 999,
                mt: 1,
                mb: 2,
                background: 'rgba(148, 163, 184, 0.18)',
                '& .MuiLinearProgress-bar': {
                  background: `linear-gradient(90deg, ${stream.accent}, #8B5CF6)`,
                },
              }}
            />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{stream.progress}% complete</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default SubjectsPage;

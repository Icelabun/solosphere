import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Paper,
  Avatar,
} from '@mui/material';
import {
  Book,
  School,
  Group,
  Timeline,
  LocalLibrary,
  EmojiEvents,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useToast } from '../../contexts/ToastContext';
import { useAuth } from '../../contexts/AuthContext';
import HeroIllustration from '../animations/HeroIllustration';
import BackgroundParticles from '../animations/BackgroundParticles';

const featurePillars = [
  { key: 'quizzes', title: 'Interactive Quizzes', icon: <School sx={{ fontSize: 32 }} />, desc: 'Adaptive question flows & instant feedback' },
  { key: 'dungeon', title: 'Study Dungeon', icon: <LocalLibrary sx={{ fontSize: 32 }} />, desc: 'Task-driven learning with rewards' },
  { key: 'xp', title: 'XP & Reward Engine', icon: <EmojiEvents sx={{ fontSize: 32 }} />, desc: 'Persistent progression and unlocks' },
  { key: 'analytics', title: 'Community Analytics', icon: <Timeline sx={{ fontSize: 32 }} />, desc: 'Track team learning and growth' },
];

const differentiators = [
  { title: 'Gamified Mastery', copy: 'Retention-first design with mastery paths and micro-goals.' },
  { title: 'Scalable Tracks', copy: 'From beginner paths to enterprise curricula — flexible & robust.' },
  { title: 'Proven Growth Engine', copy: 'Data-driven nudges and reward loops that increase completion.' },
];

const techStackItems = [
  'React',
  'MUI',
  'Node.js',
  'Socket.IO',
  'Postgres',
  'GraphQL',
  'AWS',
];

const communityHighlights = [
  { title: 'Team Collaboration', copy: 'Shared leaderboards, group missions, and mentorship paths.' },
  { title: 'Live Events', copy: 'Sprints, challenges, and live coaching for higher engagement.' },
  { title: 'Support Network', copy: 'Built-in community forums, feedback loops, and peer coaching.' },
];

const MetricsBar = ({ items = [] }) => (
  <Box sx={{ mt: 4, display: 'flex', bgcolor: 'rgba(255,255,255,0.02)', borderRadius: 1, overflow: 'hidden', alignItems: 'center', px: 1, py: 0.5 }}>
    {items.map((it, idx) => (
      <Box key={it.label} sx={{ flex: 1, textAlign: 'center', py: 1, px: 2, display: 'flex', flexDirection: 'column', gap: 0.25 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{it.value}</Typography>
        <Typography variant="caption" color="text.secondary">{it.label}</Typography>
        {idx < items.length - 1 && <Box sx={{ position: 'absolute', right: 0 }} />}
      </Box>
    ))}
  </Box>
);

const FeatureCard = ({ f }) => (
  <motion.div whileHover={{ translateY: -6 }} whileTap={{ translateY: 0 }}>
    <Paper
      elevation={0}
      sx={{
        p: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: 2,
      }}
    >
      <Box>
        <Avatar sx={{ bgcolor: 'primary.main', width: 52, height: 52, mb: 2 }}>{f.icon}</Avatar>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>{f.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{f.desc}</Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button size="small" component={RouterLink} to="/study-dungeon" sx={{ textTransform: 'uppercase', fontWeight: 700, color: 'primary.light' }}>EXPLORE MODULES ↗</Button>
      </Box>
    </Paper>
  </motion.div>
);

const PartnerTicker = () => (
  <Box sx={{ mt: 6, py: 3, borderRadius: 1, bgcolor: 'transparent', overflow: 'hidden' }}>
    <Typography variant="overline" sx={{ color: 'text.secondary', mb: 1 }}>Trusted by Top Learners</Typography>
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', overflowX: 'auto', py: 1 }}>
      {['React', 'Node', 'MongoDB', 'MUI', 'Socket.IO', 'GraphQL', 'AWS'].map((p) => (
        <Box key={p} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 96, p: 1, borderRadius: 1, bgcolor: 'rgba(255,255,255,0.02)', transition: 'all .18s', '&:hover': { opacity: 0.95, transform: 'translateY(-4px)' } }}>
          <Avatar sx={{ width: 44, height: 44, bgcolor: 'rgba(255,255,255,0.04)', mb: 1 }}>{p[0]}</Avatar>
          <Typography variant="caption" color="text.secondary">{p}</Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

const CTABanner = ({ onPrimary, primaryRoute }) => (
  <Box sx={{ mt: 8, py: { xs: 6, md: 8 }, px: { xs: 4, md: 6 }, textAlign: 'center', borderRadius: 1, bgcolor: 'rgba(99,102,241,0.06)', border: '1px solid rgba(255,255,255,0.04)' }}>
    <Typography variant="h4" sx={{ fontWeight: 900, mb: 2, maxWidth: 960, mx: 'auto' }}>Let's Accelerate Your Vision — Ready to Level Up Your Learning?</Typography>
    <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4, maxWidth: 760, mx: 'auto', lineHeight: 1.8 }}>Launch learning programs that scale with engagement and outcomes without friction.</Typography>
    <Button component={RouterLink} to={primaryRoute} variant="contained" size="large" onClick={onPrimary} sx={{ mt: 1, px: 5, py: 1.6, fontWeight: 800 }}>GET STARTED ↗</Button>
  </Box>
);

const Home = () => {
  const { push } = useToast();
  const { user } = useAuth();
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const primaryRoute = user ? '/dashboard' : '/signup';

  const stats = [
    { value: '+10k', label: 'Active Learners' },
    { value: '500+', label: 'Study Modules' },
    { value: '98%', label: 'Completion Rate' },
    { value: 'Top 1%', label: 'Gamified Platforms' },
  ];

  const handlePrimary = () => push('Thanks! Redirecting you to sign up…', { type: 'success' });

  return (
    <Box sx={{ minHeight: '100vh', background: 'radial-gradient(1200px 600px at 10% 10%, rgba(74,170,255,0.08), transparent), radial-gradient(900px 500px at 90% 90%, rgba(139,92,246,0.08), transparent), linear-gradient(180deg,#06070a 0%, #071025 60%)', color: 'white', pb: 8, position: 'relative', overflow: 'hidden' }}>
      <BackgroundParticles />
      <Box sx={{ position: 'absolute', top: '12%', left: '8%', width: 240, height: 240, borderRadius: '50%', bgcolor: 'rgba(74,170,255,0.08)', filter: 'blur(48px)', pointerEvents: 'none' }} />
      <Box sx={{ position: 'absolute', bottom: '8%', right: '6%', width: 220, height: 220, borderRadius: '50%', bgcolor: 'rgba(139,92,246,0.08)', filter: 'blur(56px)', pointerEvents: 'none' }} />
      <Container maxWidth="lg" sx={{ pt: 10, position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
              <motion.div id="at-a-glance" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}>
              <Typography variant="h2" component="h1" sx={{ fontWeight: 900, lineHeight: 1.03, fontSize: { xs: '2rem', md: '3rem' } }}>
                The World's Leading Platform for Gamified Learning & Interactive Study
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mt: 2, maxWidth: 680 }}>
                Build mastery through micro-practice, track progress in real-time, and keep learners motivated with meaningful rewards.
              </Typography>

              <MetricsBar items={stats} />

              <Box sx={{ display: 'flex', gap: 2, mt: 4, flexWrap: 'wrap' }}>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button component={RouterLink} to={primaryRoute} variant="contained" size="large" onClick={handlePrimary} sx={{ boxShadow: '0 16px 60px rgba(76,170,255,0.22)', background: 'linear-gradient(90deg,#4CAAFF,#8B5CF6)', px: 4, py: 1.6 }}>Get Started</Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button component={RouterLink} to="/login" variant="outlined" size="large" sx={{ borderColor: 'rgba(255,255,255,0.16)', color: 'rgba(255,255,255,0.95)', px: 3 }}>Sign In</Button>
                </motion.div>
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' }, position: 'relative' }}>
              <motion.div initial={{ scale: 0.9, opacity: 0.85, rotate: -2 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}>
                <Box sx={{ width: { xs: 320, md: 420 }, position: 'relative' }}>
                  <Box sx={{ position: 'absolute', top: -30, right: -40, width: 100, height: 100, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.08)', filter: 'blur(24px)', zIndex: 0 }} />
                  <HeroIllustration reducedMotion={prefersReducedMotion} />
                </Box>
              </motion.div>
            </Box>
          </Grid>
        </Grid>

        <Box id="features" sx={{ mt: 8 }}>
          <Typography variant="overline" sx={{ color: 'primary.light', fontWeight: 800, display: 'block', mb: 1 }}>WHERE WE PLAY</Typography>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Explore Learning Spaces</Typography>
          <Grid container spacing={3}>
            {featurePillars.map((f) => (
              <Grid item xs={12} sm={6} md={3} key={f.key}>
                <FeatureCard f={f} />
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box id="why" sx={{ mt: 8 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Why NEXORA</Typography>
          <Grid container spacing={3}>
            {differentiators.map((d) => (
              <Grid item xs={12} md={4} key={d.title}>
                <motion.div whileHover={{ translateY: -6 }}>
                  <Paper sx={{ p: 3, borderRadius: 2, bgcolor: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.08)', transition: 'box-shadow 0.25s' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: 'common.white' }}>{d.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{d.copy}</Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box id="tech-stack" sx={{ mt: 8 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Tech Stack</Typography>
          <Grid container spacing={2}>
            {techStackItems.map((item) => (
              <Grid item xs={6} sm={4} md={3} key={item}>
                <Paper sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{item}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box id="community" sx={{ mt: 8 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Community</Typography>
          <Grid container spacing={3}>
            {communityHighlights.map((item) => (
              <Grid item xs={12} md={4} key={item.title}>
                <Paper sx={{ p: 3, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{item.copy}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <PartnerTicker />

        <CTABanner primaryRoute={primaryRoute} onPrimary={handlePrimary} />
      </Container>

    </Box>
  );
};

export default Home;

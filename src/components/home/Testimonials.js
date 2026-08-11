import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, Avatar, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  { id: 1, name: 'Aisha', text: 'NEXORA helped me finally stick to a study routine. The XP system is oddly motivating!', avatar: '' },
  { id: 2, name: 'Daniel', text: 'Love the quick quizzes — they feel like mini wins. My retention improved a lot.', avatar: '' },
  { id: 3, name: 'Maya', text: 'Beautiful UI and thoughtful interactions. The streaks actually keep me returning daily.', avatar: '' },
];

const Testimonials = ({ reducedMotion = false }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const t = setInterval(() => setIndex(i => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, [reducedMotion]);

  const prev = () => setIndex(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex(i => (i + 1) % testimonials.length);

  return (
    <Box sx={{ mt: 6 }}>
      <Typography variant="h6" gutterBottom>What learners say</Typography>
      <Box sx={{ position: 'relative', minHeight: 140 }}>
        <Box sx={{ position: 'absolute', right: 8, top: -8, display: 'flex', gap: 1 }}>
          <IconButton size="small" onClick={prev} aria-label="Previous testimonial">
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={next} aria-label="Next testimonial">
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Box>

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={testimonials[index].id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
          >
            <Paper sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Avatar alt={testimonials[index].name} src={testimonials[index].avatar}>{testimonials[index].name?.[0]}</Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2">{testimonials[index].name}</Typography>
                <Typography variant="body2" color="text.secondary">{testimonials[index].text}</Typography>
              </Box>
            </Paper>
          </motion.div>
        </AnimatePresence>

        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mt: 1 }}>
          {testimonials.map((t, i) => (
            <Box
              key={t.id}
              onClick={() => setIndex(i)}
              sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: i === index ? 'primary.main' : 'grey.300', cursor: 'pointer' }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Testimonials;

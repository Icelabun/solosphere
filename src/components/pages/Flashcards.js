import React, { useState } from 'react';
import { TextField, Grid, Card, CardContent, IconButton, Typography } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { PageContainer, PageHeader, FormRow } from '../ui';

const Flashcards = () => {
  const [flashcards, setFlashcards] = useState([
    { question: 'What is React?', answer: 'A JavaScript library for building user interfaces.' },
    { question: 'What is a component?', answer: 'A reusable piece of UI.' },
  ]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const handleAdd = () => {
    if (question && answer) {
      setFlashcards([...flashcards, { question, answer }]);
      setQuestion('');
      setAnswer('');
    }
  };

  return (
    <PageContainer maxWidth="md">
      <PageHeader
        icon={<QuizIcon color="primary" sx={{ fontSize: 36 }} />}
        title="Flashcards"
      />
      <FormRow sx={{ mb: 3 }}>
        <TextField label="Question" value={question} onChange={e => setQuestion(e.target.value)} fullWidth sx={{ flex: 1, minWidth: { sm: 160 } }} />
        <TextField label="Answer" value={answer} onChange={e => setAnswer(e.target.value)} fullWidth sx={{ flex: 1, minWidth: { sm: 160 } }} />
        <IconButton color="primary" onClick={handleAdd} size="large" aria-label="Add flashcard" sx={{ alignSelf: { xs: 'flex-end', sm: 'center' } }}>
          <AddCircleIcon sx={{ fontSize: 32 }} />
        </IconButton>
      </FormRow>
      <Grid container spacing={3}>
        {flashcards.map((fc, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card elevation={4} sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>Question</Typography>
                <Typography variant="h6" gutterBottom>{fc.question}</Typography>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>Answer</Typography>
                <Typography variant="body1">{fc.answer}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
};

export default Flashcards;

import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Grid, Card, CardContent, CardHeader, Checkbox, IconButton } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import AddTaskIcon from '@mui/icons-material/AddTask';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

const StudyDungeon = () => {
  const [tasks, setTasks] = useState([
    { text: 'Read Chapter 1', done: false },
    { text: 'Complete Math Assignment', done: false },
  ]);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input) {
      setTasks([...tasks, { text: input, done: false }]);
      setInput('');
    }
  };

  const handleToggle = idx => {
    setTasks(tasks.map((task, i) => i === idx ? { ...task, done: !task.done } : task));
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <SchoolIcon color="primary" sx={{ fontSize: 36 }} /> Study Dungeon
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>{tasks.length} tasks</Typography>
      <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
        <TextField label="New Task" value={input} onChange={e => setInput(e.target.value)} fullWidth />
        <IconButton color="primary" onClick={handleAdd} size="large">
          <AddTaskIcon sx={{ fontSize: 40 }} />
        </IconButton>
      </Box>
      <Grid container spacing={3}>
        {tasks.map((task, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card elevation={3} sx={{ bgcolor: task.done ? 'success.light' : 'background.paper' }}>
              <CardHeader
                avatar={<Checkbox checked={task.done} onChange={() => handleToggle(idx)} color="success" />}
                title={task.text}
                subheader={task.done ? 'Completed' : 'Pending'}
                action={task.done ? <AssignmentTurnedInIcon color="success" /> : null}
              />
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {task.done ? 'Great job! Task completed.' : 'Keep going! You can do it.'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default StudyDungeon; 
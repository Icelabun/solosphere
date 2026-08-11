import React, { useState } from 'react';
import { Typography, Button, List, ListItem, ListItemText, ListItemSecondaryAction, Box } from '@mui/material';
import { PageContainer, PageHeader } from '../ui';

const Quests = () => {
  const [quests, setQuests] = useState([
    { text: 'Finish React project', done: false },
    { text: 'Review notes', done: false },
  ]);

  const handleComplete = idx => {
    setQuests(quests.map((q, i) => i === idx ? { ...q, done: true } : q));
  };

  return (
    <PageContainer maxWidth="sm">
      <PageHeader title="Daily Quests" />
      <List>
        {quests.map((quest, idx) => (
          <ListItem
            key={idx}
            divider
            sx={{
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 1,
              py: 2,
            }}
          >
            <ListItemText
              primary={quest.text}
              sx={{ textDecoration: quest.done ? 'line-through' : 'none', minWidth: 0, flex: 1 }}
            />
            <ListItemSecondaryAction sx={{ position: { xs: 'static', sm: 'absolute' }, mt: { xs: 1, sm: 0 } }}>
              {!quest.done && (
                <Button variant="contained" size="small" onClick={() => handleComplete(idx)}>
                  Complete
                </Button>
              )}
              {quest.done && (
                <Typography color="success.main" component="span">Completed</Typography>
              )}
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </PageContainer>
  );
};

export default Quests;

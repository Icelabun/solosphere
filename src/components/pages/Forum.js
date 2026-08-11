import React, { useState } from 'react';
import { TextField, Button, Grid, Card, CardContent, CardHeader, Avatar, IconButton, Typography } from '@mui/material';
import ForumIcon from '@mui/icons-material/Forum';
import AddCommentIcon from '@mui/icons-material/AddComment';
import PersonIcon from '@mui/icons-material/Person';
import { PageContainer, PageHeader, FormRow } from '../ui';

const Forum = () => {
  const [posts, setPosts] = useState([
    { author: 'Alice', content: 'Welcome to the forum!' },
    { author: 'Bob', content: 'Hello everyone!' },
  ]);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handleAdd = () => {
    if (author && content) {
      setPosts([...posts, { author, content }]);
      setAuthor('');
      setContent('');
    }
  };

  return (
    <PageContainer maxWidth="md">
      <PageHeader
        icon={<ForumIcon color="primary" sx={{ fontSize: 36 }} />}
        title="Forum"
        subtitle={`${posts.length} posts`}
      />
      <FormRow sx={{ mb: 3 }}>
        <TextField label="Name" value={author} onChange={e => setAuthor(e.target.value)} fullWidth sx={{ flex: { sm: 1 }, minWidth: { sm: 140 } }} />
        <TextField label="Message" value={content} onChange={e => setContent(e.target.value)} fullWidth sx={{ flex: { sm: 2 }, minWidth: { sm: 200 } }} />
        <IconButton color="primary" onClick={handleAdd} size="large" aria-label="Add post" sx={{ alignSelf: { xs: 'flex-end', sm: 'center' } }}>
          <AddCommentIcon sx={{ fontSize: 32 }} />
        </IconButton>
      </FormRow>
      <Grid container spacing={3}>
        {posts.map((post, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card elevation={3}>
              <CardHeader
                avatar={<Avatar><PersonIcon /></Avatar>}
                title={post.author}
                subheader={new Date().toLocaleDateString()}
              />
              <CardContent>
                <Typography variant="body1">{post.content}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
};

export default Forum;

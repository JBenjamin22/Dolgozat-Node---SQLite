import express from 'express';
import { getAllPosts, getPostById, createPost, deletePost } from './data/db.js';

const app = express();
app.use(express.json());

app.listen(3080, () => {
  console.log('Server is running on port 3080');
});
app.get('/posts', (req, res) => {
  const posts = getAllPosts();
  res.status(200).json(posts);
});

app.getById('/posts/:id', (req, res) => {
  const post = getPostById(req.params.id);
  if (post) {
    res.status(200).json(post);
  } else {
    res.status(404).json({ error: "Poszt nem található" });
  }
});

app.post('/posts', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Poszt adat hiány" });
  }
  const result = createPost(title, content);
  res.status(201).json({ id: result, title, content });
});

app.delete('/posts/:id', (req, res) => {
  const result = deletePost(req.params.id);
  if (result) {
    res.status(204).send();
  } else {
    res.status(404).json({ error: "Poszt nem található" });
  }
});

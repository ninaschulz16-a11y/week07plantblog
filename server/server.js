import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());


app.get('/', (req,res)=>{
  res.status(200).json('this is a test text');
});


app.get('/posts', async (req,res)=>{
  try{
    const result = await db.query(`
      SELECT posts.*, categories.name AS category_name
      FROM posts
      LEFT JOIN categories
      ON posts.category_id = categories.id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('Unable to fetch posts:', err);
    res.status(500).json({error:'Failed to fetch posts'});
  }
});


app.get('/posts/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const result = await db.query(`
      SELECT posts.*, categories.name AS category_name
      FROM posts
      LEFT JOIN categories
      ON posts.category_id = categories.id
      WHERE posts.id = $1
    `, [id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching single post:', err);
    res.status(500).json({ error: 'Failed to fetch post' });
  }
});


app.get('/categories', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM categories ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('Failed to fetch categories:', err);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});


app.get('/posts/category/:categoryName', async (req,res)=>{
  const categoryName = req.params.categoryName;
  try{
    const result = await db.query(`
      SELECT posts.*, categories.name AS category_name
      FROM posts
      LEFT JOIN categories
      ON posts.category_id = categories.id
      WHERE categories.name = $1
    `, [categoryName]);
    res.json(result.rows);
  } catch (err) {
    console.error('Unable to fetch posts by category:', err);
    res.status(500).json({error:'Failed to fetch posts by category'});
  }
});


app.get('/comments/:postId', async (req, res) => {
  const postId = req.params.postId;
  try {
    const result = await db.query(
      'SELECT * FROM comments WHERE post_id = $1 ORDER BY created_at DESC',
      [postId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching comments:', err);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});


app.post('/comments', async (req, res) => {
  const { post_id, author, content } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO comments (post_id, author, content) VALUES ($1, $2, $3) RETURNING *',
      [post_id, author, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error adding comment:', err);
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

app.listen(PORT, () => {
  console.log (`Server started on http://localhost:${PORT}`);
});

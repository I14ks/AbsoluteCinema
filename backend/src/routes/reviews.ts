import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

router.get('/reviews', (req, res) => {
  try {
    const reviews = db.prepare('SELECT * FROM reviews ORDER BY created_at DESC').all();
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

router.post('/reviews', (req, res) => {
  try {
    const { name, rating, text, date } = req.body;
    
    if (!name || !rating || !text || !date) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const stmt = db.prepare('INSERT INTO reviews (name, rating, text, date) VALUES (?, ?, ?, ?)');
    const result = stmt.run(name, rating, text, date);
    
    res.status(201).json({ id: result.lastInsertRowid, name, rating, text, date });
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

export default router;

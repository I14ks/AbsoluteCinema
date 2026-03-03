import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import reviewsRouter from './routes/reviews.js';
import contactRouter from './routes/contact.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api', reviewsRouter);
app.use('/api', contactRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

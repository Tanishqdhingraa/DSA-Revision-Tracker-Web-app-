import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import questionRoutes from './routes/questionRoutes.js';

dotenv.config();
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error('MONGO_URI and JWT_SECRET must be set in backend/.env');
  process.exit(1);
}
await connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => 
  res.json({ message: 'DSA Revision Tracker API is running.' }));
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

app.listen(process.env.PORT || 5000, () => console.log(`Server running on port ${process.env.PORT || 5000}`));


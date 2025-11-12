import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import coreRoutes from './routes/core.js';
import txRoutes from './routes/tx.js';
import reportRoutes from './routes/reports.js';

dotenv.config({ path: process.env.DOTENV_PATH || undefined });

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api', coreRoutes);
app.use('/api', txRoutes);
app.use('/api', reportRoutes);

export default app;


import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import path from 'path';
import fs from 'fs';
import authRoutes from './routes/auth.routes.js';
import uploadRoutes from './routes/upload.routes.js';
import diagnosisRoutes from './routes/diagnosis.routes.js';
import reportRoutes from './routes/report.routes.js';
import { SERVER_CONFIG } from './config/server.config.js';
import errorHandler from './middlewares/error.middleware.js';

const app = express();

// Basic middlewares
app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging
app.use(morgan('dev'));

// Rate limiter (global)
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
  max: parseInt(process.env.RATE_LIMIT_MAX || '200', 10),
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Make uploads dir accessible (serve static)
app.use('/uploads', express.static(path.resolve(SERVER_CONFIG.uploadsDir)));

// API
app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/diagnosis', diagnosisRoutes);
app.use('/api/reports', reportRoutes);

// health
app.get('/api/health', (req, res) => res.json({ ok: true, ts: Date.now() }));

// error handler (last)
app.use(errorHandler);

export default app;

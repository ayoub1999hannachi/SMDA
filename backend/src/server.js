import dotenv from 'dotenv';
dotenv.config();

import fs from 'fs';
import http from 'http';
import https from 'https';
import mongoose from 'mongoose';
import app from './app.js';
import { SERVER_CONFIG } from './config/server.config.js';

const PORT = parseInt(process.env.PORT || '4000', 10);
const USE_HTTPS = (process.env.USE_HTTPS === 'true');

async function start() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/medfusion';
  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');

  // ensure uploads dir exists
  try { fs.mkdirSync(SERVER_CONFIG.uploadsDir, { recursive: true }); } catch (e) { /* ignore */ }

  if (USE_HTTPS && fs.existsSync('server.key') && fs.existsSync('server.cert')) {
    const options = { key: fs.readFileSync('server.key'), cert: fs.readFileSync('server.cert') };
    https.createServer(options, app).listen(PORT, () => console.log(`HTTPS running on port ${PORT}`));
  } else {
    http.createServer(app).listen(PORT, () => console.log(`HTTP running on port ${PORT}`));
  }
}

start().catch(err => { console.error(err); process.exit(1); });

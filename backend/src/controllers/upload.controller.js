import fs from 'fs';
import path from 'path';
import { SERVER_CONFIG } from '../config/server.config.js';

export async function handleUpload(req, res) {
  if (!req.file) return res.status(400).json({ ok:false, error: 'No file' });
  const ext = path.extname(req.file.originalname) || '.png';
  const newName = `${req.file.filename}${ext}`;
  const newPath = path.join(SERVER_CONFIG.uploadsDir, newName);
  try {
    fs.renameSync(req.file.path, newPath);
    // return relative path for client consumption
    res.json({ ok: true, path: `/uploads/${newName}`, filename: newName });
  } catch (e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}

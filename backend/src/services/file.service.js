import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { SERVER_CONFIG } from '../config/server.config.js';

export async function ensureUploadsDir() {
  await fs.mkdir(SERVER_CONFIG.uploadsDir, { recursive: true });
}

export async function saveFile(file) {
  // file is multer file in tmp_uploads
  const ext = path.extname(file.originalname) || '';
  const safeName = `${file.filename}${ext}`;
  const targetPath = path.join(SERVER_CONFIG.uploadsDir, safeName);
  await fs.rename(file.path, targetPath);
  return targetPath;
}

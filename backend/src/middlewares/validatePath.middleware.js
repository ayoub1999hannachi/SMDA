import path from 'path';
import { SERVER_CONFIG } from '../config/server.config.js';

export default function(filePath) {
  const base = path.resolve(SERVER_CONFIG.uploadsDir);
  const target = path.resolve(filePath);
  if (!target.startsWith(base)) throw new Error('Invalid file path');
  return target;
}

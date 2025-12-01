import path from 'path';
export const SERVER_CONFIG = {
  uploadsDir: process.env.UPLOADS_DIR ? path.resolve(process.cwd(), process.env.UPLOADS_DIR) : path.resolve(process.cwd(), 'uploads'),
  maxFileSizeBytes: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10) // default 10 MB
};

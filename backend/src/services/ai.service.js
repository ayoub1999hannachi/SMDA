import axios from 'axios';
import { SERVER_CONFIG } from '../config/server.config.js';

const ML_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001/predict';

async function analyzeXray(imagePath) {
  try {
    // If your ML service expects a filepath on server, send full path:
    const payload = { imagePath };
    const res = await axios.post(ML_URL, payload, { timeout: 60_000 });
    return res.data;
  } catch (e) {
    // fallback mock
    return { mocked: true, generatedAt: Date.now(), findings: ['no-finding'] };
  }
}

export default { analyzeXray };

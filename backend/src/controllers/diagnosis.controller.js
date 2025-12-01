import aiService from '../services/ai.service.js';

export async function runDiagnosis(req, res) {
  try {
    const { imagePath } = req.body;
    if (!imagePath) return res.status(400).json({ ok:false, error: 'imagePath required' });
    const result = await aiService.analyzeXray(imagePath);
    res.json({ ok:true, result });
  } catch (e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}

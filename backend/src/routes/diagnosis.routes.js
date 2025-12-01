import { Router } from 'express';
import { runDiagnosis } from '../controllers/diagnosis.controller.js';
const router = Router();

router.post('/', runDiagnosis);

export default router;

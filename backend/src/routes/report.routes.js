import { Router } from 'express';
import multer from 'multer';
import authMiddleware from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/roles.middleware.js';
import { uploadReport, editOrAcceptReport, getReports, getStats } from '../controllers/report.controller.js';

const upload = multer({ dest: 'tmp_uploads/' });
const router = Router();

// Patient uploads
router.post('/', authMiddleware, authorizeRoles('patient'), upload.single('image'), uploadReport);

// Doctor edits / accepts / rejects
router.patch('/:id', authMiddleware, authorizeRoles('doctor','admin'), editOrAcceptReport);

// Get reports for current user
router.get('/my', authMiddleware, getReports);

// Dashboard stats
router.get('/stats', authMiddleware, authorizeRoles('doctor','admin'), getStats);

export default router;

import { Router } from 'express';
import multer from 'multer';
import { handleUpload } from '../controllers/upload.controller.js';
const upload = multer({ dest: 'tmp_uploads/' });
const router = Router();

router.post('/', upload.single('image'), handleUpload);

export default router;

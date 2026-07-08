import { Router } from 'express';
import multer from 'multer';
import { handleUpload } from '../controllers/upload.controller';

const router = Router();
const upload = multer({ dest: 'uploads/' }); // Temporary storage

router.post('/upload', upload.single('file'), handleUpload);

export default router;

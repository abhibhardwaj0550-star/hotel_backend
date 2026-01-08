import express from 'express';
import multer from 'multer';
import { uploadImage, uploadMultipleImages } from "../controllers/upload.js";

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
});

router.post('/upload', upload.single('image'), uploadImage);

router.post('/upload/bulk', upload.array('images', 10), uploadMultipleImages
);

export default router;

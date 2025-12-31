import cloudinary from '../config/cloudinary.js';

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const base64 = req.file.buffer.toString('base64');
        const file = `data:${req.file.mimetype};base64,${base64}`;

        const result = await cloudinary.uploader.upload(file, {
            folder: 'uploads',
        });

        res.status(200).json({
            url: result.secure_url,
            public_id: result.public_id,
        });
    } catch (error) {
        console.error('Cloudinary Upload Error:', error);
        res.status(500).json({ error: error.message });
    }
};


export const uploadMultipleImages = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No images uploaded' });
        }

        const uploadPromises = req.files.map((file) => {
            const base64 = file.buffer.toString('base64');
            const image = `data:${file.mimetype};base64,${base64}`;

            return cloudinary.uploader.upload(image, {
                folder: 'uploads',
            });
        });

        const results = await Promise.all(uploadPromises);

        const images = results.map((result) => ({
            url: result.secure_url,
            public_id: result.public_id,
        }));

        res.status(200).json({
            count: images.length,
            images,
        });
    } catch (error) {
        console.error('Bulk Upload Error:', error);
        res.status(500).json({ error: error.message });
    }
};

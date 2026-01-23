import express from 'express';
import multer from 'multer';
const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/resume/");
    },
    filename: function (req, file, cb) {
        const id = req.params.id;

        // Get the file extension
        const ext = file.originalname.split('.').pop();

        // Construct the filename as id.extension
        const filename = `${id}.${ext}`;

        // Call the callback with null for error and the constructed filename
        cb(null, filename);
    },
});

const upload = multer({ storage: storage });

// Match this to your frontend request
router.post("/uploads/resume/:id", upload.single("resume"), (req, res) => {
    const file = req.file;
    if (!file) {
        return res.status(400).json({ 
            success: false, 
            message: 'No file uploaded.' 
        });
    }
    
    res.status(200).json({ 
        success: true, 
        message: 'Resume uploaded successfully',
        filename: file.filename,
        path: file.path 
    });
});

export default router;
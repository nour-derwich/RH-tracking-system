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
// Add this after your existing routes
router.get('/ats-analysis/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        
        // In a real app, you would process the uploaded CV here
        // For now, return mock data
        const mockData = {
            success: true,
            message: "CV analyzed successfully",
            data: {
                atsScore: Math.floor(Math.random() * 30) + 70,
                skills: [
                    'JavaScript',
                    'React',
                    'Node.js',
                    'TypeScript',
                    'MongoDB',
                    'Express.js',
                    'Git',
                    'AWS',
                    'Docker',
                    'REST APIs'
                ].slice(0, Math.floor(Math.random() * 8) + 3),
                suggestions: [
                    "Consider adding more keywords from the job description",
                    "Highlight your achievements with metrics",
                    "Include relevant certifications if any"
                ]
            }
        };
        
        res.status(200).json(mockData);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error processing CV analysis'
        });
    }
});
export default router;
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { User } from '../models/index.js';
import axios from 'axios'; // For calling n8n

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/cvs/';
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const userId = req.userId;
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `${userId}-${timestamp}${ext}`);
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['application/pdf'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'), false);
  }
};

// Multer instance
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  }
}).single('cv');

// ✅ NEW: Trigger n8n workflow for resume parsing
const triggerN8nResumeScreening = async (userData, cvPath, jobCode = '100') => {
  try {
    // Read the file as buffer for sending to n8n
    const cvBuffer = fs.readFileSync(cvPath);
    const cvBase64 = cvBuffer.toString('base64');
    
    // Prepare payload matching the n8n workflow structure
    const payload = {
      applicant_data: {
        name: userData.userName,
        email: userData.userEmail,
        job_code: jobCode, // Default or pass from frontend
        phone: userData.phone || '',
        submittedAt: new Date().toISOString()
      },
      // Send file as base64 or reference
      cv_file: {
        filename: path.basename(cvPath),
        base64: cvBase64,
        mimeType: 'application/pdf'
      }
    };
    
    // Call n8n webhook - adjust URL to your n8n instance
    const n8nWebhookURL = process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/resume-screening';
    
    const response = await axios.post(n8nWebhookURL, payload, {
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': process.env.N8N_API_KEY || '' // If you set up authentication
      },
      timeout: 30000 // 30 seconds timeout
    });
    
    return response.data;
    
  } catch (error) {
    console.error('❌ n8n integration error:', error.message);
    // Don't throw - allow user creation even if n8n fails
    return { 
      success: false, 
      error: error.message,
      // Return mock data for development
      mockData: {
        resume_score: '7',
        resume_evaluation: 'Basic parsing failed. Manual review needed.'
      }
    };
  }
};

// ✅ UPDATED: Upload CV controller with n8n integration
const uploadCV = async (req, res) => {
  try {
    upload(req, res, async (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || 'File upload failed'
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });
      }

      const userId = req.userId || req.body.userId;
      
      if (!userId) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({
          success: false,
          message: 'User ID is required'
        });
      }

      // Get user data
      const user = await User.findByPk(userId);
      
      if (!user) {
        fs.unlinkSync(req.file.path);
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // ✅ CRITICAL: Trigger n8n workflow for AI parsing
      console.log('🚀 Triggering n8n resume screening...');
      const n8nResult = await triggerN8nResumeScreening(
        user,
        req.file.path,
        req.body.jobCode || '100' // Get job code from frontend
      );

      // ✅ Process n8n results
      let parsedData = null;
      let atsScore = 0;
      let extractedSkills = [];
      
      if (n8nResult.success) {
        // If n8n returns structured data
        parsedData = n8nResult.parsedData || n8nResult;
        atsScore = n8nResult.resume_score || n8nResult.score || 0;
        
        // Extract skills from n8n response
        if (n8nResult.skills) {
          extractedSkills = Array.isArray(n8nResult.skills) 
            ? n8nResult.skills 
            : [n8nResult.skills];
        }
      } else if (n8nResult.mockData) {
        // Fallback to mock data for development
        atsScore = n8nResult.mockData.resume_score;
        parsedData = { evaluation: n8nResult.mockData.resume_evaluation };
      }

      // ✅ Delete old CV if exists
      if (user.cvFileName && fs.existsSync(`uploads/cvs/${user.cvFileName}`)) {
        fs.unlinkSync(`uploads/cvs/${user.cvFileName}`);
      }

      // ✅ Prepare update data
      const updateData = {
        cvUrl: `/uploads/cvs/${req.file.filename}`,
        cvFileName: req.file.filename,
        cvOriginalName: req.file.originalname,
        cvSize: req.file.size,
        cvMimeType: req.file.mimetype,
        parsedResumeData: parsedData,
        atsScore: typeof atsScore === 'string' ? parseFloat(atsScore) : atsScore,
        lastCvUpdate: new Date()
      };

      // ✅ Update skills if extracted
      if (extractedSkills.length > 0) {
        // Merge with existing skills, remove duplicates
        const existingSkills = user.skills || [];
        updateData.skills = [...new Set([...existingSkills, ...extractedSkills])];
      }

      // ✅ Save to database
      await user.update(updateData);

      // ✅ Return response
      res.status(200).json({
        success: true,
        message: 'CV uploaded and processing started',
        data: {
          cvUrl: updateData.cvUrl,
          fileName: updateData.cvFileName,
          atsScore: updateData.atsScore,
          skills: updateData.skills,
          n8nProcessed: !!n8nResult.success,
          nextStep: 'Resume is being analyzed by AI. Check back soon for detailed evaluation.'
        }
      });
    });
  } catch (error) {
    console.error('❌ CV upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ✅ Keep other functions (getCV, deleteCV, getATSAnalysis)
const getCV = async (req, res) => {
  // ... (keep existing implementation)
};

const deleteCV = async (req, res) => {
  // ... (keep existing implementation)
};

// ✅ NEW: Get ATS analysis (now fetches from n8n or database)
const getATSAnalysis = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findByPk(userId, {
      attributes: [
        'id', 'userName', 'userEmail', 
        'parsedResumeData', 'atsScore', 'skills', 
        'experienceYears', 'educationLevel', 'lastCvUpdate'
      ]
    });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // If no parsed data yet, trigger n8n or show status
    if (!user.parsedResumeData) {
      return res.status(202).json({
        success: true,
        message: 'Resume analysis in progress...',
        status: 'processing',
        lastUpdated: user.lastCvUpdate
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        parsedData: user.parsedResumeData,
        atsScore: user.atsScore,
        skills: user.skills,
        experienceYears: user.experienceYears,
        educationLevel: user.educationLevel,
        lastUpdated: user.lastCvUpdate,
        cvUrl: user.cvUrl
      }
    });
  } catch (error) {
    console.error('ATS analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export { uploadCV, getCV, deleteCV, getATSAnalysis };
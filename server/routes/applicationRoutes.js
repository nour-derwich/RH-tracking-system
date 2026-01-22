import express from 'express';
import Application from '../models/Application.js';

const router = express.Router();

import {addApplication} from '../controllers/Application/addApplication.js';
 import getApplicationsByCandidate from '../controllers/Application/getApplicationsByCandidate.js'
import { getApplications } from '../controllers/Application/getApplications.js';
import { getApplication } from '../controllers/Application/getApplication.js';
import{deleteApplication} from '../controllers/Application/deleteApplication.js';
import {getApplicationsByJob} from '../controllers/Application/getApplicationsByJob.js';
import{getApplicationStats} from '../controllers/Application/getApplicationStats.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';
import {updateApplicationStatus} from '../controllers/Application/updateApplicationStatus.js';

router.post('/post-application', addApplication); 
router.get('/get-application/:id', getApplication);
router.get('/all-application/', getApplications);
// Update application status
router.put('/:id/status', authorizeRoles('employer', 'coordinator', 'recruiter'), updateApplicationStatus);

// Delete application
router.delete('/:id', authorizeRoles('employer', 'coordinator'), deleteApplication);

// Get applications by job
router.get('/job/:jobId', getApplicationsByJob);

// Get applications by candidate
router.get('/candidate/:candidateId', getApplicationsByCandidate);

// Get application statistics
router.get('/stats/overview', authorizeRoles('employer', 'coordinator'), getApplicationStats);

export default router;
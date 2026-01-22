import express from 'express';
import Recruiter from '../models/Recruiter.js';

const router = express.Router();

import {addRecruiter} from '../controllers/Recruiter/addRecruiter.js';
import {allRecruiter} from '../controllers/Recruiter/allRecruiter.js';
import {getRecruiter} from '../controllers/Recruiter/getRecruiter.js';
import {getAvailableRecruiters} from '../controllers/Recruiter/getAvailableRecruiters.js';
import {getRecruitersByJob}from '../controllers/Recruiter/getRecruitersByJob.js';
import {getRecruitersByUser} from '../controllers/Recruiter/getRecruitersByUser.js';
import {getRecruiterStats} from '../controllers/Recruiter/getRecruiterStats.js';
import {deleteRecruiter} from '../controllers/Recruiter/deleteRecruiter.js';
import {updateRecruiter} from '../controllers/Recruiter/updateRecruiter.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';


router.post('/post-recruiter', addRecruiter); 
router.get('/get-recruiter/:id', getRecruiter);
router.get('/all-recruiter', allRecruiter);
// Get available recruiters
router.get('/available', authorizeRoles('coordinator', 'employer'), getAvailableRecruiters);

// Get single recruiter assignment
router.get('/:id', getRecruiter);

// Get recruiters by job ID
router.get('/job/:jobId', getRecruitersByJob);

// Get recruiter assignments by user ID
router.get('/user/:userId', getRecruitersByUser);

// Get recruiter statistics
router.get('/stats/:recruiterId', getRecruiterStats);

// Update recruiter assignment
router.put('/:id', authorizeRoles('coordinator', 'employer'), updateRecruiter);

// Delete recruiter assignment
router.delete('/:id', authorizeRoles('coordinator', 'employer'), deleteRecruiter);

export default router;
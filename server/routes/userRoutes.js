import express from 'express';
import User from '../models/User.js';

const router = express.Router();

import { getUsers } from '../controllers/User/getUsers.js';
import { getUser } from '../controllers/User/getUser.js';
import { addUser } from '../controllers/User/addUser.js';
import { deleteUser } from '../controllers/User/deleteUser.js';
import { updateUser } from '../controllers/User/updateUser.js';
import { updateUserByCandidate } from '../controllers/User/updateUserByCandidate.js';
import {getUserApplications} from '../controllers/User/getUserApplications.js';
import {updateAssignmentStatus} from '../controllers/User/updateAssignmentStatus.js';
import {getUsersByRole} from '../controllers/User/getUsersByRole.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

router.get('/all-users', getUsers); 
router.post('/add-user', addUser); 
router.get('/user/:id', getUser); 
router.delete('/delete-user/:id', deleteUser); 
router.put('/update-user/:id', updateUser);
router.put('/update-user-by-candidate/', updateUserByCandidate);
// User applications
router.get('/:id/applications', authenticate, getUserApplications);

// Assignment status (for coordinators/employers)
router.put('/:id/assignment', authenticate, authorizeRoles('coordinator', 'employer'), updateAssignmentStatus);

// Get users by role
router.get('/role/:role', authenticate, authorizeRoles('employer', 'coordinator', 'admin'), getUsersByRole);

// Candidate applying for job
router.post('/apply', authenticate, authorizeRoles('candidate'), updateUserByCandidate);

export default router;
import express from 'express';
import { login, logout, register, getProfile } from '../controllers/Auth/Auth.js';
import { authenticate } from '../middleware/VerifyToken.js';
import User from '../models/User.js';

const router = express.Router();

// Public routes
router.post('/login', login); 
router.post('/logout', logout); 
router.post('/register', register);

// Protected routes (require authentication)
router.get('/validuser', authenticate, async (req, res) => {
    try {
        // Use findByPk (Sequelize) instead of findById (Mongoose)
        const validuser = await User.findByPk(req.userId, {
            attributes: { exclude: ['userPassword'] }
        });
        
        if (!validuser) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        
        res.status(200).json({
            success: true,
            validuser
        });
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
});

// Add profile route
router.get('/profile', authenticate, getProfile);

export default router;
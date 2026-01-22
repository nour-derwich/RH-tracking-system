import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const secret = process.env.JWT_SECRET || "atsjwtkey";

const authenticate = async (req, res, next) => {
    try {
        // Get token from Authorization header or cookies
        let token;
        
        // Check Authorization header
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        
        // Check cookies if no token in header
        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }
        
        // If no token found
        if (!token) {
            return res.status(401).json({
                success: false,
                error: 'Access denied. No token provided.'
            });
        }
        
        // Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, secret);
        } catch (jwtError) {
            if (jwtError.name === 'TokenExpiredError') {
                return res.status(401).json({
                    success: false,
                    error: 'Token expired. Please log in again.'
                });
            }
            if (jwtError.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    success: false,
                    error: 'Invalid token. Please log in again.'
                });
            }
            throw jwtError;
        }
        
        // Find user in database
        const user = await User.findByPk(decoded.userId, {
            attributes: { exclude: ['userPassword'] }
        });
        
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'User not found or account deleted.'
            });
        }
        
        // Check if user is active (optional - add isActive field to User model if needed)
        // if (user.isActive === false) {
        //     return res.status(403).json({
        //         success: false,
        //         error: 'Account is deactivated. Please contact administrator.'
        //     });
        // }
        
        // Attach user info to request
        req.token = token;
        req.userId = decoded.userId;
        req.user = user;
        req.userRole = user.role;

        next();
    } catch (error) {
        console.error('Authentication error:', error);
        
        // Handle database errors
        if (error.name === 'SequelizeDatabaseError') {
            return res.status(500).json({
                success: false,
                error: 'Database error. Please try again later.'
            });
        }
        
        // Handle other unexpected errors
        return res.status(500).json({
            success: false,
            error: 'Authentication failed. Please try again.',
            message: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export { authenticate };
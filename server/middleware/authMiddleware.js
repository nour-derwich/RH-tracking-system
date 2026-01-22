import jwt from 'jsonwebtoken';
import { User } from '../models/index.js'; // Adjust import based on your structure

const secret = process.env.JWT_SECRET || "atsjwtkey";

const authenticate = async (req, res, next) => {
    try {
        // Get token from Authorization header or cookies
        let token;
        
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        
        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }
        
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
        
        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                error: 'Account is deactivated. Please contact administrator.'
            });
        }
        
        // Attach user info to request
        req.token = token;
        req.userId = decoded.userId;
        req.user = user;
        req.userRole = user.role;

        next();
    } catch (error) {
        console.error('Authentication error:', error);
        
        if (error.name === 'SequelizeDatabaseError') {
            return res.status(500).json({
                success: false,
                error: 'Database error. Please try again later.'
            });
        }
        
        return res.status(500).json({
            success: false,
            error: 'Authentication failed. Please try again.',
            message: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    error: 'User not authenticated.'
                });
            }
            
            if (!allowedRoles.includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    error: `Access denied. Required roles: ${allowedRoles.join(', ')}. Your role: ${req.user.role}`
                });
            }
            
            next();
        } catch (error) {
            console.error('Authorization error:', error);
            return res.status(500).json({
                success: false,
                error: 'Authorization failed.'
            });
        }
    };
};

// Export both middlewares
export { authenticate, authorizeRoles };

// Optional: Pre-configured middleware combinations
export const authCandidate = [authenticate, authorizeRoles('candidate')];
export const authEmployer = [authenticate, authorizeRoles('employer')];
export const authRecruiter = [authenticate, authorizeRoles('recruiter')];
export const authCoordinator = [authenticate, authorizeRoles('coordinator')];
export const authAdmin = [authenticate, authorizeRoles('employer', 'coordinator')];
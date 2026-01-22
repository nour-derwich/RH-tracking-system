const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            // Check if user exists in request (should be set by authenticate middleware)
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    error: 'User not authenticated.'
                });
            }
            
            // Check if user role is in allowed roles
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

export { authorizeRoles };
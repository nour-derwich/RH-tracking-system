import User from '../../models/User.js'
import uniqid from 'uniqid';

const addUser = async (req, res) => {
    try {
        const { userName, userEmail, userPassword, gender, address, userType } = req.body;
        
        // Check if user already exists
        const existingUser = await User.findOne({ 
            where: { userEmail } 
        });
        
        if (existingUser) {
            return res.status(400).json({ 
                success: false,
                message: 'User with this email already exists' 
            });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(userPassword, 10);
        
        // Create new user
        const newUser = await User.create({
            userName,
            userEmail,
            userPassword: hashedPassword,
            gender,
            address,
            role: userType || 'candidate', // Using 'role' instead of 'userType'
            isAssigned: false
        });
        
        // Return user without password
        const userResponse = {
            id: newUser.id,
            userName: newUser.userName,
            userEmail: newUser.userEmail,
            gender: newUser.gender,
            address: newUser.address,
            role: newUser.role,
            isAssigned: newUser.isAssigned,
            createdAt: newUser.createdAt,
            updatedAt: newUser.updatedAt
        };
        
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: userResponse
        });
    } catch (error) {
        console.error('Error adding user:', error);
        
        // Handle validation errors
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: error.errors.map(err => ({
                    field: err.path,
                    message: err.message
                }))
            });
        }
        
        // Handle unique constraint errors
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Failed to add user',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {addUser};
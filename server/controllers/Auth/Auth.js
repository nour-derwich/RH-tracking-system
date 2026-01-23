import User from '../../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// N8N Webhook Function
const triggerN8nWebhook = async (user, jobCode, phone) => {
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    
    if (!n8nWebhookUrl) {
        console.warn('N8N_WEBHOOK_URL not set, skipping n8n trigger');
        return;
    }

    try {
        // For Resume Screening n8n template
        const response = await fetch(n8nWebhookUrl, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.N8N_API_KEY || ''}`
            },
            body: JSON.stringify({
                candidateEmail: user.userEmail,
                candidateName: user.userName,
                candidateId: user.id,
                jobCode: jobCode || '100',
                phoneNumber: phone || '',
                resumeUrl: '', 
                applicationDate: new Date().toISOString(),
                source: 'web_application',
                status: 'new_application'
            })
        });

        if (!response.ok) {
            console.warn(`N8N webhook responded with status: ${response.status}`);
        } else {
            const responseData = await response.json();
            console.log('N8N webhook triggered successfully:', responseData);
        }
        
    } catch (error) {
        console.error('Error triggering n8n webhook:', error.message);
    }
};

const register = async (req, res) => {
    try {
        const {
            userName,
            userEmail,
            userPassword,
            gender,
            address,
            role,
            isAssigned,
            linkedinUrl,
            githubUrl,
            portfolioUrl,
            skills,
            jobCode,
            phone
        } = req.body;

        // Validate required fields
        if (!userName || !userEmail || !userPassword || !gender || !address) {
            return res.status(400).json({ 
                success: false,
                error: 'Missing required fields: userName, userEmail, userPassword, gender, address'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid email format'
            });
        }

        // Validate role if provided
        const validRoles = ['employer', 'coordinator', 'recruiter', 'candidate'];
        if (role && !validRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid role. Must be one of: employer, coordinator, recruiter, candidate'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ where: { userEmail } });
        if (existingUser) {
            return res.status(409).json({ 
                success: false,
                error: 'User with this email already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(userPassword, 10);

        // Prepare user data
        const userData = {
            userName,
            userEmail,
            userPassword: hashedPassword,
            gender,
            address,
            role: role || 'candidate',
            isAssigned: isAssigned || false,
            isActive: true, // ✅ Add this
            phone: phone || null, // ✅ Add this
            linkedinUrl: linkedinUrl || null,
            githubUrl: githubUrl || null,
            portfolioUrl: portfolioUrl || null,
            skills: skills || []
        };

        // Create new user
        const newUser = await User.create(userData);

        // ✅ Trigger n8n webhook for registration
        if (newUser.role === 'candidate') {
            try {
                await triggerN8nWebhook(newUser, jobCode, phone);
            } catch (webhookError) {
                console.error('N8N webhook failed (non-critical):', webhookError.message);
            }
        }

        // Generate JWT token
        const token = jwt.sign(
            { 
                userId: newUser.id,
                email: newUser.userEmail,
                role: newUser.role
            }, 
            process.env.JWT_SECRET || 'atsjwtkey', 
            { expiresIn: '24h' }
        );

        // Set cookie
        res.cookie('token', token, { 
            maxAge: 24 * 60 * 60 * 1000, // 24 hours
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });

        // Return user data with job code for frontend
        const userResponse = {
            id: newUser.id,
            userName: newUser.userName,
            userEmail: newUser.userEmail,
            jobCode: jobCode || '100',
            phone: phone || '',
            gender: newUser.gender,
            address: newUser.address,
            role: newUser.role,
            isAssigned: newUser.isAssigned,
            linkedinUrl: newUser.linkedinUrl,
            githubUrl: newUser.githubUrl,
            portfolioUrl: newUser.portfolioUrl,
            skills: newUser.skills,
            createdAt: newUser.createdAt,
            updatedAt: newUser.updatedAt
        };

        res.status(201).json({ 
            success: true,
            message: 'User created successfully',
            user: userResponse,
            token,
            nextStep: 'cv_upload'
        });
    }
    catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ 
            success: false,
            error: 'Internal server error',
            message: error.message 
        });
    }
};

const login = async (req, res) => {
    try {
        const { userEmail, userPassword } = req.body;

        // Validate input
        if (!userEmail || !userPassword) {
            return res.status(400).json({ 
                success: false,
                error: 'Email and password are required'
            });
        }

        // Find user by email
        const user = await User.findOne({ 
            where: { userEmail },
            attributes: ['id', 'userName', 'userEmail', 'userPassword', 'gender', 'address', 'role', 'isAssigned', 'createdAt', 'updatedAt']
        });
        
        if (!user) {
            return res.status(401).json({ 
                success: false,
                error: 'Invalid email or password' 
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(userPassword, user.userPassword);

        if (!isPasswordValid) {
            return res.status(401).json({ 
                success: false,
                error: 'Invalid email or password' 
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { 
                userId: user.id,
                email: user.userEmail,
                role: user.role
            }, 
            process.env.JWT_SECRET || 'atsjwtkey', 
            { expiresIn: '24h' }
        );

        // Set cookie
        res.cookie('token', token, { 
            maxAge: 24 * 60 * 60 * 1000, // 24 hours
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });

        // Return user data (excluding password)
        const userResponse = {
            id: user.id,
            userName: user.userName,
            userEmail: user.userEmail,
            gender: user.gender,
            address: user.address,
            role: user.role,
            isAssigned: user.isAssigned,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        };

        res.status(200).json({ 
            success: true, 
            message: "Login successful", 
            user: userResponse, 
            token 
        });
        
    }
    catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({ 
            success: false,
            error: 'Internal server error',
            message: error.message 
        });
    }
};

const logout = (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });
        
        res.status(200).json({ 
            success: true, 
            message: "Logout successful" 
        });
    } catch (error) {
        console.error('Error logging out user:', error);
        res.status(500).json({ 
            success: false,
            error: 'Internal server error',
            message: error.message 
        });
    }
};

// Get current user profile
const getProfile = async (req, res) => {
    try {
        const userId = req.userId;
        
        const user = await User.findByPk(userId, {
            attributes: { 
                exclude: ['userPassword'] 
            }
        });
        
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        
        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
};

export { 
    register, 
    login, 
    logout,
    getProfile
};
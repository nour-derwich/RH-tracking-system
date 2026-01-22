import Recruiter from '../../models/Recruiter.js'

const addRecruiter = async (req, res) => {
    try {
        const { jobID, recruiterID, feedbackForm } = req.body;
        
        console.log('Creating recruiter assignment:', req.body);

        // Validate required fields
        if (!jobID || !recruiterID) {
            return res.status(400).json({ 
                success: false,
                message: 'Job ID and Recruiter ID are required' 
            });
        }

        // Check if job exists
        const job = await Job.findByPk(jobID);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Check if user exists and is a recruiter
        const user = await User.findOne({
            where: {
                id: recruiterID,
                role: 'recruiter'
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Recruiter not found or user is not a recruiter'
            });
        }

        // Check if recruiter is already assigned to this job
        const existingAssignment = await Recruiter.findOne({
            where: {
                jobId: jobID,
                userId: recruiterID
            }
        });

        if (existingAssignment) {
            return res.status(400).json({
                success: false,
                message: 'Recruiter is already assigned to this job'
            });
        }

        // Create new recruiter assignment
        const newRecruiter = await Recruiter.create({
            jobId: jobID,
            userId: recruiterID,
            feedbackForm: feedbackForm || []
        });

        // Update user's isAssigned status
        await User.update(
            { isAssigned: true },
            { where: { id: recruiterID } }
        );

        // Get the created recruiter with associations
        const createdRecruiter = await Recruiter.findByPk(newRecruiter.id, {
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'employmentType', 'location']
                },
                {
                    association: 'user',
                    attributes: ['id', 'userName', 'userEmail', 'role']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Recruiter assigned successfully',
            data: createdRecruiter
        });
    } catch (error) {
        console.error('Error adding recruiter:', error);
        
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

        res.status(500).json({
            success: false,
            message: error.message || 'Failed to add recruiter',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {addRecruiter};
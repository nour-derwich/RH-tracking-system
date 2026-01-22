import User from '../../models/User.js'
import Job from '../../models/Job.js';
import Application from '../../models/Application.js';
const updateUserByCandidate = async (req, res) => {
    try {
        const { jobID, candidateID, status } = req.body;
        
        console.log("Update user by candidate - Applying for job");
        console.log(req.body);
        
        // Validate input
        if (!jobID || !candidateID) {
            return res.status(400).json({
                success: false,
                message: 'Job ID and Candidate ID are required'
            });
        }
        
        // Check if user exists
        const user = await User.findByPk(candidateID);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Candidate not found'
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
        
        // Check if already applied
        const existingApplication = await Application.findOne({
            where: {
                jobId: jobID,
                candidateId: candidateID
            }
        });
        
        if (existingApplication) {
            return res.status(400).json({
                success: false,
                message: 'Already applied for this job'
            });
        }
        
        // Create application
        const application = await Application.create({
            jobId: jobID,
            candidateId: candidateID,
            applicationStatus: status || 'pending'
        });
        
        // Add job to user's appliedJobs through association
        await user.addAppliedJob(job, {
            through: { status: status || 'active' }
        });
        
        // Add user to job's applicants through association
        await job.addApplicant(user, {
            through: { status: status || 'active' }
        });
        
        // Get updated user with applications
        const updatedUser = await User.findByPk(candidateID, {
            attributes: { exclude: ['userPassword'] },
            include: [
                {
                    association: 'applications',
                    include: ['job']
                },
                {
                    association: 'appliedJobs',
                    through: { attributes: ['status'] }
                }
            ]
        });
        
        res.status(200).json({
            success: true,
            message: 'Successfully applied for job',
            data: {
                application,
                user: updatedUser
            }
        });
    } catch (error) {
        console.error('Error updating user by candidate:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update user by candidate',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};



export { updateUserByCandidate };
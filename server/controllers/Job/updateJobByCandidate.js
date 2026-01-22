import Job from '../../models/Job.js'

const updateJobByCandidate = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        const { jobID, candidateID, status } = req.body;

        // Validate input
        if (!jobID || !candidateID) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Job ID and Candidate ID are required'
            });
        }

        // Check if job exists
        const job = await Job.findByPk(jobID, { transaction });
        if (!job) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                error: 'Job not found'
            });
        }

        // Check if candidate exists
        const candidate = await User.findByPk(candidateID, { transaction });
        if (!candidate) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                error: 'Candidate not found'
            });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            where: {
                jobId: jobID,
                candidateId: candidateID
            },
            transaction
        });

        if (existingApplication) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                error: 'Already applied for this job'
            });
        }

        // Create application
        const application = await Application.create({
            jobId: jobID,
            candidateId: candidateID,
            applicationStatus: status || 'pending'
        }, { transaction });

        // Add candidate to job's applicants through association
        await job.addApplicant(candidate, {
            through: { status: status || 'active' },
            transaction
        });

        // Add job to candidate's appliedJobs through association
        await candidate.addAppliedJob(job, {
            through: { status: status || 'active' },
            transaction
        });

        await transaction.commit();
        
        // Get updated job with applicants
        const updatedJob = await Job.findByPk(jobID, {
            include: [
                {
                    association: 'applicants',
                    through: { attributes: ['status'] },
                    attributes: ['id', 'userName', 'userEmail']
                }
            ]
        });

        res.status(200).json({
            success: true,
            message: 'Successfully applied for job',
            data: {
                application,
                job: updatedJob
            }
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error updating job by candidate:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update job by candidate',
            message: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export { updateJobByCandidate };
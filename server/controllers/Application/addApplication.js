import Application from '../../models/Application.js'
import uniqid from 'uniqid';

const addApplication = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        const { _id, jobID, candidateID, applicationStatus, applicationForm, candidateFeedback } = req.body;

        // If _id is provided, update existing application
        if (_id) {
            const existingApplication = await Application.findByPk(_id, { transaction });
            
            if (!existingApplication) {
                await transaction.rollback();
                return res.status(404).json({ 
                    success: false,
                    message: "Application not found" 
                });
            }
            
            // Prepare update data
            const updateData = {};
            if (jobID) {
                // Verify job exists
                const job = await Job.findByPk(jobID, { transaction });
                if (!job) {
                    await transaction.rollback();
                    return res.status(404).json({
                        success: false,
                        message: "Job not found"
                    });
                }
                updateData.jobId = jobID;
            }
            
            if (candidateID) {
                // Verify candidate exists
                const candidate = await User.findByPk(candidateID, { transaction });
                if (!candidate) {
                    await transaction.rollback();
                    return res.status(404).json({
                        success: false,
                        message: "Candidate not found"
                    });
                }
                updateData.candidateId = candidateID;
            }
            
            if (applicationStatus) {
                updateData.applicationStatus = applicationStatus;
                if (applicationStatus === 'reviewed' || applicationStatus === 'shortlisted') {
                    updateData.reviewedAt = new Date();
                }
            }
            
            if (applicationForm) {
                updateData.applicationForm = applicationForm;
            }
            
            if (candidateFeedback) {
                updateData.candidateFeedback = candidateFeedback;
            }
            
            // Update application
            await Application.update(updateData, {
                where: { id: _id },
                transaction
            });
            
            await transaction.commit();
            
            // Get updated application
            const updatedApplication = await Application.findByPk(_id, {
                include: [
                    {
                        association: 'job',
                        attributes: ['id', 'jobTitle', 'employmentType', 'location']
                    },
                    {
                        association: 'candidate',
                        attributes: ['id', 'userName', 'userEmail']
                    }
                ]
            });
            
            res.status(200).json({
                success: true,
                message: 'Application updated successfully',
                data: updatedApplication
            });
        } 
        // If no _id, create new application
        else {
            // Validate required fields for new application
            if (!jobID || !candidateID) {
                await transaction.rollback();
                return res.status(400).json({
                    success: false,
                    message: 'Job ID and Candidate ID are required'
                });
            }
            
            // Verify job exists
            const job = await Job.findByPk(jobID, { transaction });
            if (!job) {
                await transaction.rollback();
                return res.status(404).json({
                    success: false,
                    message: "Job not found"
                });
            }
            
            // Verify candidate exists
            const candidate = await User.findByPk(candidateID, { transaction });
            if (!candidate) {
                await transaction.rollback();
                return res.status(404).json({
                    success: false,
                    message: "Candidate not found"
                });
            }
            
            // Check if application already exists
            const existingApp = await Application.findOne({
                where: {
                    jobId: jobID,
                    candidateId: candidateID
                },
                transaction
            });
            
            if (existingApp) {
                await transaction.rollback();
                return res.status(400).json({
                    success: false,
                    message: "Application already exists for this job and candidate"
                });
            }
            
            // Create new application
            const newApplication = await Application.create({
                jobId: jobID,
                candidateId: candidateID,
                applicationStatus: applicationStatus || 'pending',
                applicationForm: applicationForm || [],
                candidateFeedback: candidateFeedback || []
            }, { transaction });
            
            // Add candidate to job's applicants through association
            await job.addApplicant(candidate, {
                through: { status: 'active' },
                transaction
            });
            
            // Add job to candidate's appliedJobs through association
            await candidate.addAppliedJob(job, {
                through: { status: 'active' },
                transaction
            });
            
            await transaction.commit();
            
            // Get created application with associations
            const createdApplication = await Application.findByPk(newApplication.id, {
                include: [
                    {
                        association: 'job',
                        attributes: ['id', 'jobTitle', 'employmentType', 'location']
                    },
                    {
                        association: 'candidate',
                        attributes: ['id', 'userName', 'userEmail']
                    }
                ]
            });
            
            res.status(201).json({
                success: true,
                message: 'Application created successfully',
                data: createdApplication
            });
        }
    } catch (error) {
        await transaction.rollback();
        console.error('Error adding/updating application:', error);
        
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
        
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({
                success: false,
                message: 'Application already exists for this job and candidate'
            });
        }
        
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to process application',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export {addApplication};
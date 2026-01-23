import Application from '../../models/Application.js';
import Job from '../../models/Job.js';
import User from '../../models/User.js';
import { sequelize } from '../../config/connectDB.js';

const addApplication = async (req, res) => {
    let transaction;
    
    try {
        transaction = await sequelize.transaction();
        
        const { 
            jobId,
            candidateId,
            applicationStatus = 'pending', 
            applicationForm = [], 
            candidateFeedback = [] 
        } = req.body;

        console.log('Received application data:', req.body);

        // Validate required fields
        if (!jobId || !candidateId) {
            return res.status(400).json({
                success: false,
                message: 'Job ID and Candidate ID are required'
            });
        }

        // Verify job exists
        const job = await Job.findByPk(jobId, { transaction });
        if (!job) {
            if (transaction) await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Verify candidate exists
        const candidate = await User.findByPk(candidateId, { transaction });
        if (!candidate) {
            if (transaction) await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: "Candidate not found"
            });
        }

        // Check if application already exists
        const existingApp = await Application.findOne({
            where: {
                jobId,
                candidateId
            },
            transaction
        });

        if (existingApp) {
            if (transaction) await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        // Create new application
        const newApplication = await Application.create({
            jobId,
            candidateId,
            applicationStatus,
            applicationForm,
            candidateFeedback,
            appliedAt: new Date()
        }, { transaction });

        // Commit transaction
        await transaction.commit();

        // Get created application with associations
        const createdApplication = await Application.findByPk(newApplication.id, {
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'company', 'employmentType', 'location']
                },
                {
                    association: 'candidate',
                    attributes: ['id', 'name', 'email']
                }
            ]
        });

        console.log('Application created successfully:', createdApplication.id);

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully',
            data: createdApplication
        });

    } catch (error) {
        // Rollback transaction if it exists and hasn't been committed
        if (transaction && !transaction.finished) {
            await transaction.rollback();
        }
        
        console.error('Error processing application:', error);
        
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
                message: 'You have already applied for this job'
            });
        }
        
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to submit application'
        });
    }
};

export { addApplication };
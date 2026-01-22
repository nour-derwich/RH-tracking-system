import Job from '../../models/Job.js'

const updateJob = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        const { id } = req.params;
        const { jobTitle, employmentType, location, salary, description, applicationForm } = req.body;

        // Check if job exists
        const job = await Job.findByPk(id, { transaction });
        if (!job) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Prepare update data
        const updateData = {};
        
        if (jobTitle !== undefined) updateData.jobTitle = jobTitle;
        if (employmentType !== undefined) updateData.employmentType = employmentType;
        if (location !== undefined) updateData.location = location;
        if (salary !== undefined) updateData.salary = salary;
        if (description !== undefined) updateData.description = description;
        
        // Handle application form update
        if (applicationForm) {
            if (applicationForm.question !== undefined) {
                updateData.applicationFormQuestions = applicationForm.question;
            }
            if (applicationForm.answer !== undefined) {
                updateData.applicationFormAnswers = applicationForm.answer;
            }
        }

        // Update job
        await Job.update(updateData, {
            where: { id },
            transaction,
            returning: true,
            individualHooks: true
        });

        await transaction.commit();
        
        // Get updated job
        const updatedJob = await Job.findByPk(id, {
            include: [
                {
                    association: 'applications',
                    attributes: ['id']
                }
            ]
        });

        // Format the response
        const jobResponse = {
            ...updatedJob.toJSON(),
            applicationForm: {
                question: updatedJob.applicationFormQuestions || [],
                answer: updatedJob.applicationFormAnswers || []
            }
        };
        
        delete jobResponse.applicationFormQuestions;
        delete jobResponse.applicationFormAnswers;

        res.status(200).json({
            success: true,
            message: 'Job updated successfully',
            data: jobResponse
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error updating job:', error);
        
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
            message: 'Failed to update job',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export { updateJob };
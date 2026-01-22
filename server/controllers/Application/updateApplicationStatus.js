import Application from '../../models/Application.js'

const updateApplicationStatus = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        const { id } = req.params;
        const { applicationStatus, feedback } = req.body;
        
        // Validate status
        const validStatuses = ['pending', 'reviewed', 'shortlisted', 'rejected', 'accepted'];
        if (applicationStatus && !validStatuses.includes(applicationStatus)) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: `Invalid application status. Must be one of: ${validStatuses.join(', ')}`
            });
        }
        
        // Find application
        const application = await Application.findByPk(id, { transaction });
        if (!application) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }
        
        // Prepare update data
        const updateData = {};
        if (applicationStatus) {
            updateData.applicationStatus = applicationStatus;
            
            // Set reviewedAt if status changes to reviewed or shortlisted
            if (applicationStatus === 'reviewed' || applicationStatus === 'shortlisted') {
                updateData.reviewedAt = new Date();
            }
        }
        
        if (feedback) {
            updateData.candidateFeedback = Array.isArray(application.candidateFeedback) 
                ? [...application.candidateFeedback, feedback]
                : [feedback];
        }
        
        // Update application
        await Application.update(updateData, {
            where: { id },
            transaction
        });
        
        await transaction.commit();
        
        // Get updated application
        const updatedApplication = await Application.findByPk(id, {
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle']
                },
                {
                    association: 'candidate',
                    attributes: ['id', 'userName', 'userEmail']
                }
            ]
        });
        
        res.status(200).json({
            success: true,
            message: 'Application status updated successfully',
            data: updatedApplication
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error updating application status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update application status'
        });
    }
};
export{updateApplicationStatus};
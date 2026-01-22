import Application from '../../models/Application.js';
const deleteApplication = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        const { id } = req.params;
        
        // Find application with associations
        const application = await Application.findByPk(id, {
            include: ['job', 'candidate'],
            transaction
        });
        
        if (!application) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }
        
        // Remove candidate from job's applicants
        if (application.job && application.candidate) {
            await application.job.removeApplicant(application.candidate, { transaction });
            await application.candidate.removeAppliedJob(application.job, { transaction });
        }
        
        // Delete the application
        await application.destroy({ transaction });
        
        await transaction.commit();
        
        res.status(200).json({
            success: true,
            message: 'Application deleted successfully'
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error deleting application:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete application'
        });
    }
};
export{deleteApplication};
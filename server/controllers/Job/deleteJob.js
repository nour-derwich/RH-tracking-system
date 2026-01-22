import Job from '../../models/Job.js'

const deleteJob = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        const jobId = req.params.id;
        
        // Check if job exists
        const job = await Job.findByPk(jobId, { transaction });
        if (!job) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Delete associated applications first
        await Application.destroy({
            where: { jobId },
            transaction
        });

        // Delete the job
        await job.destroy({ transaction });

        await transaction.commit();
        
        res.status(200).json({
            success: true,
            message: 'Job deleted successfully'
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error deleting job:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete job',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {deleteJob};
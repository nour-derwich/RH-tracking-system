import Application from '../../models/Application.js'

const getApplicationsByJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { status } = req.query;
        
        // Verify job exists
        const job = await Job.findByPk(jobId);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }
        
        // Build where clause
        const whereClause = { jobId };
        if (status) whereClause.applicationStatus = status;
        
        const applications = await Application.findAll({
            where: whereClause,
            include: [
                {
                    association: 'candidate',
                    attributes: ['id', 'userName', 'userEmail', 'gender', 'address']
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        
        res.status(200).json({
            success: true,
            data: applications,
            job: {
                id: job.id,
                title: job.jobTitle,
                location: job.location
            },
            count: applications.length
        });
    } catch (error) {
        console.error('Error fetching applications by job:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch applications for this job'
        });
    }
};
export{getApplicationsByJob};
import Job from '../../models/Job.js';

const getJobsByEmployer = async (req, res) => {
    try {
        const { employerId } = req.params;
        
        // Assuming there's an employerId field in Job model
        // If not, you'll need to adjust this based on your schema
        const jobs = await Job.findAll({
            where: { employerId }, // Adjust this field name as needed
            include: [
                {
                    association: 'applications',
                    attributes: ['id', 'applicationStatus']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: jobs
        });
    } catch (error) {
        console.error('Error fetching employer jobs:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch employer jobs'
        });
    }
};
export{getJobsByEmployer};
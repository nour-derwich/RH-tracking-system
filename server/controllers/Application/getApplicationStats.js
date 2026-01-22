import Application from '../../models/Application.js'

const getApplicationStats = async (req, res) => {
    try {
        const stats = await Application.findAll({
            attributes: [
                'applicationStatus',
                [sequelize.fn('COUNT', sequelize.col('id')), 'count']
            ],
            group: ['applicationStatus']
        });
        
        const totalApplications = await Application.count();
        
        // Get recent applications
        const recentApplications = await Application.findAll({
            include: [
                {
                    association: 'job',
                    attributes: ['jobTitle']
                },
                {
                    association: 'candidate',
                    attributes: ['userName']
                }
            ],
            limit: 5,
            order: [['createdAt', 'DESC']]
        });
        
        res.status(200).json({
            success: true,
            data: {
                totalApplications,
                statusDistribution: stats,
                recentApplications
            }
        });
    } catch (error) {
        console.error('Error fetching application stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch application statistics'
        });
    }
};
export{getApplicationStats};
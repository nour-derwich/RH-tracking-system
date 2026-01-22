import Job from '../../models/Job.js';
import Application from '../../models/Application.js';
const getJobStats = async (req, res) => {
    try {
        const stats = await Job.findAll({
            attributes: [
                'employmentType',
                [sequelize.fn('COUNT', sequelize.col('id')), 'count']
            ],
            group: ['employmentType']
        });

        const totalJobs = await Job.count();
        const totalApplications = await Application.count();

        res.status(200).json({
            success: true,
            data: {
                totalJobs,
                totalApplications,
                byEmploymentType: stats
            }
        });
    } catch (error) {
        console.error('Error fetching job stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch job statistics'
        });
    }
};

// Search jobs
const searchJobs = async (req, res) => {
    try {
        const { query, location, employmentType, minSalary, maxSalary } = req.query;
        
        const whereClause = {};
        
        if (query) {
            whereClause[sequelize.Op.or] = [
                { jobTitle: { [sequelize.Op.iLike]: `%${query}%` } },
                { description: { [sequelize.Op.iLike]: `%${query}%` } }
            ];
        }
        
        if (location) {
            whereClause.location = { [sequelize.Op.iLike]: `%${location}%` };
        }
        
        if (employmentType) {
            whereClause.employmentType = employmentType;
        }
        
        // Note: Salary is stored as string, you might need to parse it
        // This is a simplified example
        if (minSalary || maxSalary) {
            // Implement salary filtering based on your data structure
        }

        const jobs = await Job.findAll({
            where: whereClause,
            include: [
                {
                    association: 'applications',
                    attributes: ['id']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: jobs,
            count: jobs.length
        });
    } catch (error) {
        console.error('Error searching jobs:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to search jobs'
        });
    }
};
export{searchJobs,getJobStats};
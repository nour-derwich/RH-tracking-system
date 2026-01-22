import Recruiter from '../../models/Recruiter.js'

const allRecruiter = async (req, res) => {
    try {
        const { jobId, isActive, page = 1, limit = 10 } = req.query;
        
        // Build where clause
        const whereClause = {};
        if (jobId) whereClause.jobId = jobId;
        if (isActive !== undefined) whereClause.isActive = isActive === 'true';

        // Calculate pagination
        const offset = (page - 1) * limit;

        // Get recruiters with pagination
        const { count, rows: recruiters } = await Recruiter.findAndCountAll({
            where: whereClause,
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'employmentType', 'location']
                },
                {
                    association: 'user',
                    attributes: ['id', 'userName', 'userEmail', 'role', 'isAssigned']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: recruiters,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching recruiters:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {allRecruiter};
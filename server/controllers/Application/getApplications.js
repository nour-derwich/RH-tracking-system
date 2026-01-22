import Application from '../../models/Application.js'

const getApplications = async (req, res) => {
    try {
        // Get query parameters
        const { 
            jobId, 
            candidateId, 
            applicationStatus,
            jobTitle,
            candidateName,
            startDate,
            endDate,
            page = 1, 
            limit = 10,
            sortBy = 'createdAt',
            sortOrder = 'DESC'
        } = req.query;
        
        // Build where clause
        const whereClause = {};
        
        if (jobId) whereClause.jobId = jobId;
        if (candidateId) whereClause.candidateId = candidateId;
        if (applicationStatus) whereClause.applicationStatus = applicationStatus;
        
        // Date filtering
        if (startDate || endDate) {
            whereClause.createdAt = {};
            if (startDate) whereClause.createdAt[sequelize.Op.gte] = new Date(startDate);
            if (endDate) whereClause.createdAt[sequelize.Op.lte] = new Date(endDate);
        }
        
        // Calculate pagination
        const offset = (page - 1) * limit;
        
        // Build include conditions
        const includeConditions = [
            {
                association: 'job',
                attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary'],
                where: jobTitle ? { jobTitle: { [sequelize.Op.iLike]: `%${jobTitle}%` } } : undefined
            },
            {
                association: 'candidate',
                attributes: ['id', 'userName', 'userEmail', 'gender', 'address'],
                where: candidateName ? { userName: { [sequelize.Op.iLike]: `%${candidateName}%` } } : undefined
            }
        ];
        
        // Get applications with pagination
        const { count, rows: applications } = await Application.findAndCountAll({
            where: whereClause,
            include: includeConditions,
            limit: parseInt(limit),
            offset: offset,
            order: [[sortBy, sortOrder]],
            distinct: true // Important for count with includes
        });
        
        res.status(200).json({
            success: true,
            data: applications,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        });
        
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export {getApplications};
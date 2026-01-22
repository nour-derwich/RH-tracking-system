import User from '../../models/User.js'

const getUsers = async (req, res) => {
    try {
        // Optional query parameters
        const { role, isAssigned, page = 1, limit = 10 } = req.query;
        
        // Build where clause
        const whereClause = {};
        if (role) whereClause.role = role;
        if (isAssigned !== undefined) whereClause.isAssigned = isAssigned === 'true';
        
        // Calculate pagination
        const offset = (page - 1) * limit;
        
        // Get users with pagination
        const { count, rows: users } = await User.findAndCountAll({
            where: whereClause,
            attributes: { exclude: ['userPassword'] },
            include: [
                {
                    association: 'applications',
                    attributes: ['id', 'applicationStatus']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });
        
        res.status(200).json({
            success: true,
            data: users,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        });
    } catch (error) {
        console.error('Error getting users:', error);
        res.status(500).json({
            success: false,
            message: "Failed to get users",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export {getUsers};
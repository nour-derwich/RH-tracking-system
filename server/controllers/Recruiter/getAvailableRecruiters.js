import User from '../../models/User.js'

const getAvailableRecruiters = async (req, res) => {
    try {
        const recruiters = await User.findAll({
            where: {
                role: 'recruiter',
                isAssigned: false,
                isActive: true
            },
            attributes: ['id', 'userName', 'userEmail', 'gender', 'address', 'createdAt'],
            order: [['userName', 'ASC']]
        });

        res.status(200).json({
            success: true,
            data: recruiters,
            count: recruiters.length
        });
    } catch (error) {
        console.error('Error fetching available recruiters:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch available recruiters'
        });
    }
};
export{getAvailableRecruiters};
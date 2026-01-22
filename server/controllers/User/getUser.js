import User from '../../models/User.js'

const getUser = async (req, res) => {
    try {
        const userId = req.params.id;
        
        const user = await User.findByPk(userId, {
            attributes: { exclude: ['userPassword'] },
            include: [
                {
                    association: 'applications',
                    include: [
                        {
                            association: 'job',
                            attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary']
                        }
                    ]
                },
                {
                    association: 'appliedJobs',
                    through: { attributes: ['status'] },
                    attributes: ['id', 'jobTitle', 'location']
                }
            ]
        });
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error('Error getting user:', error);
        res.status(500).json({
            success: false,
            message: "Failed to get user",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export {getUser};
import User from '../../models/User.js'
const getUsersByRole = async (req, res) => {
    try {
        const { role } = req.params;
        
        // Validate role
        const validRoles = ['employer', 'coordinator', 'recruiter', 'candidate'];
        if (!validRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid role specified'
            });
        }
        
        const users = await User.findAll({
            where: { role },
            attributes: { exclude: ['userPassword'] },
            order: [['userName', 'ASC']]
        });
        
        res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        console.error('Error getting users by role:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get users by role'
        });
    }
};
export{getUsersByRole};
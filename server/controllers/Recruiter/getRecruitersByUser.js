import User from '../../models/User.js'
import Recruiter from '../../models/Recruiter.js'

const getRecruitersByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        
        // Check if user exists and is a recruiter
        const user = await User.findOne({
            where: {
                id: userId,
                role: 'recruiter'
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Recruiter not found'
            });
        }

        const recruiterAssignments = await Recruiter.findAll({
            where: { userId },
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary', 'description']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: recruiterAssignments,
            recruiter: {
                id: user.id,
                name: user.userName,
                email: user.userEmail,
                isAssigned: user.isAssigned
            }
        });
    } catch (error) {
        console.error('Error fetching recruiter assignments:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch recruiter assignments'
        });
    }
}
export{getRecruitersByUser};
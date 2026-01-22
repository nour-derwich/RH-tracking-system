import Application from '../../models/Application.js';
const getUserApplications = async (req, res) => {
    try {
        const { id } = req.params;
        
        const applications = await Application.findAll({
            where: { candidateId: id },
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary']
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        
        res.status(200).json({
            success: true,
            data: applications
        });
    } catch (error) {
        console.error('Error getting user applications:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get user applications'
        });
    }
};
export {getUserApplications};
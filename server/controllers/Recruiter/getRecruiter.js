import Recruiter from '../../models/Recruiter.js'

const getRecruiter = async (req, res) => {
    try {
        const recID = req.params.id;
        
        const recruiter = await Recruiter.findByPk(recID, {
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary', 'description']
                },
                {
                    association: 'user',
                    attributes: ['id', 'userName', 'userEmail', 'role', 'isAssigned', 'address', 'gender']
                }
            ]
        });

        if (!recruiter) {
            return res.status(404).json({
                success: false,
                message: 'Recruiter assignment not found'
            });
        }

        res.status(200).json({
            success: true,
            data: recruiter
        });
    } catch (error) {
        console.error('Error fetching recruiter:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {getRecruiter};
import Application from '../../models/Application.js'

const getApplication = async (req, res) => {
    try {
        const applicationID = req.params.id;
        
        const application = await Application.findByPk(applicationID, {
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary', 'description']
                },
                {
                    association: 'candidate',
                    attributes: ['id', 'userName', 'userEmail', 'gender', 'address', 'role']
                }
            ]
        });
        
        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: application
        });
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {getApplication};
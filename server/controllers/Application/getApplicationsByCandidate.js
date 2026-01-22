import { Application, User, Job } from '../../models/index.js';

const getApplicationsByCandidate = async (req, res) => {
    try {
        const { candidateId } = req.params;
        const { status, jobId } = req.query;
        
        console.log('Received request for candidateId:', candidateId);

        // Verify candidate exists
        const candidate = await User.findByPk(candidateId);
        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: 'Candidate not found'
            });
        }
        
        // Build where clause
        const whereClause = { candidateId };
        if (status) whereClause.applicationStatus = status;
        if (jobId) whereClause.jobId = jobId;
        
        // ✅ FIX: Use the correct association name from models/index.js
        // In your models/index.js, it's defined as Application.belongsTo(Job, { as: 'job' })
        const applications = await Application.findAll({
            where: whereClause,
            include: [
                {
                    model: Job,
                    as: 'job', // This should match the association alias in models/index.js
                    attributes: ['id', 'jobTitle', 'employmentType', 'location', 'salary', 'company']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        console.log(`Found ${applications.length} applications for candidate ${candidateId}`);
        
        res.status(200).json({
            success: true,
            data: applications,
            candidate: {
                id: candidate.id,
                name: candidate.userName,
                email: candidate.userEmail
            },
            count: applications.length
        });
    } catch (error) {
        console.error('Error fetching applications by candidate:', error);
        
        // Debug: Check what associations are available
        console.log('Application associations:', Object.keys(Application.associations || {}));
        
        res.status(500).json({
            success: false,
            message: 'Failed to fetch applications for this candidate',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export default getApplicationsByCandidate;
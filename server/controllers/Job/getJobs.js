import Job from '../../models/Job.js';

const getJobs = async (req, res) => {
    try {
        // Get query parameters
        const { 
            employmentType, 
            location, 
            page = 1, 
            limit = 10 
        } = req.query;

        // Build where clause
        const whereClause = {};
        
        if (employmentType) {
            whereClause.employmentType = employmentType;
        }
        
        if (location) {
            whereClause.location = location;
        }

        // Calculate pagination
        const offset = (page - 1) * limit;

        // Get jobs with pagination
        const { count, rows: jobs } = await Job.findAndCountAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        // Format the response
        const formattedJobs = jobs.map(job => {
            const jobData = job.toJSON();
            return {
                ...jobData,
                applicationForm: {
                    question: jobData.applicationFormQuestions || [],
                    answer: jobData.applicationFormAnswers || []
                }
            };
        });

        res.status(200).json({
            success: true,
            data: formattedJobs,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching jobs:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch jobs',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export { getJobs };
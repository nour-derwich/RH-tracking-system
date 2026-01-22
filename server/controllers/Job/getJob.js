import Job from '../../models/Job.js';

const getJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        
        const job = await Job.findByPk(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Format the response
        const jobResponse = {
            ...job.toJSON(),
            applicationForm: {
                question: job.applicationFormQuestions || [],
                answer: job.applicationFormAnswers || []
            }
        };

        res.status(200).json({
            success: true,
            data: jobResponse
        });
    } catch (error) {
        console.error('Error fetching job:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export { getJob };
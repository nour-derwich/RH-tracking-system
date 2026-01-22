import Recruiter from '../../models/Recruiter.js';
import Job from '../../models/Job.js';

const getRecruitersByJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        
        // Check if job exists
        const job = await Job.findByPk(jobId);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        const recruiters = await Recruiter.findAll({
            where: { jobId },
            include: [
                {
                    association: 'user',
                    attributes: ['id', 'userName', 'userEmail', 'role', 'isAssigned']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: recruiters,
            job: {
                id: job.id,
                jobTitle: job.jobTitle,
                location: job.location
            }
        });
    } catch (error) {
        console.error('Error fetching recruiters by job:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch recruiters for this job'
        });
    }
};
export{getRecruitersByJob};
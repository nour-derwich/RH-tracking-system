import Recruiter from '../../models/Recruiter.js';

const getRecruiterStats = async (req, res) => {
    try {
        const { recruiterId } = req.params;

        // Get total assignments
        const totalAssignments = await Recruiter.count({
            where: { userId: recruiterId }
        });

        // Get active assignments
        const activeAssignments = await Recruiter.count({
            where: {
                userId: recruiterId,
                isActive: true
            }
        });

        // Get jobs assigned to this recruiter
        const assignedJobs = await Recruiter.findAll({
            where: { userId: recruiterId },
            include: [{
                association: 'job',
                attributes: ['id', 'jobTitle', 'location']
            }],
            attributes: ['id', 'createdAt']
        });

        res.status(200).json({
            success: true,
            data: {
                totalAssignments,
                activeAssignments,
                completedAssignments: totalAssignments - activeAssignments,
                assignedJobs: assignedJobs.map(assignment => ({
                    assignmentId: assignment.id,
                    job: assignment.job,
                    assignedDate: assignment.createdAt
                }))
            }
        });
    } catch (error) {
        console.error('Error fetching recruiter stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch recruiter statistics'
        });
    }
};
export{getRecruiterStats};
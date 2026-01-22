import Recruiter from '../../models/Recruiter.js'

const deleteRecruiter = async (req, res) => {
    try {
        const { id } = req.params;

        // Find recruiter assignment
        const recruiter = await Recruiter.findByPk(id, {
            include: ['user']
        });

        if (!recruiter) {
            return res.status(404).json({
                success: false,
                message: 'Recruiter assignment not found'
            });
        }

        // Get user ID before deletion
        const userId = recruiter.userId;

        // Delete the assignment
        await recruiter.destroy();

        // Check if user has other assignments
        const otherAssignments = await Recruiter.count({
            where: { userId }
        });

        // If no other assignments, update user's isAssigned status
        if (otherAssignments === 0) {
            await User.update(
                { isAssigned: false },
                { where: { id: userId } }
            );
        }

        res.status(200).json({
            success: true,
            message: 'Recruiter assignment deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting recruiter:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete recruiter assignment'
        });
    }
};
export {deleteRecruiter};
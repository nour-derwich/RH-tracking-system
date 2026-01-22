import Recruiter from '../../models/Recruiter.js'

const updateRecruiter = async (req, res) => {
    try {
        const { id } = req.params;
        const { feedbackForm, isActive } = req.body;

        // Find recruiter assignment
        const recruiter = await Recruiter.findByPk(id);
        if (!recruiter) {
            return res.status(404).json({
                success: false,
                message: 'Recruiter assignment not found'
            });
        }

        // Prepare update data
        const updateData = {};
        if (feedbackForm !== undefined) updateData.feedbackForm = feedbackForm;
        if (isActive !== undefined) updateData.isActive = isActive;

        // Update recruiter
        await Recruiter.update(updateData, {
            where: { id },
            returning: true
        });

        // Get updated recruiter
        const updatedRecruiter = await Recruiter.findByPk(id, {
            include: [
                {
                    association: 'job',
                    attributes: ['id', 'jobTitle']
                },
                {
                    association: 'user',
                    attributes: ['id', 'userName']
                }
            ]
        });

        res.status(200).json({
            success: true,
            message: 'Recruiter assignment updated successfully',
            data: updatedRecruiter
        });
    } catch (error) {
        console.error('Error updating recruiter:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update recruiter assignment'
        });
    }
};

export{updateRecruiter};
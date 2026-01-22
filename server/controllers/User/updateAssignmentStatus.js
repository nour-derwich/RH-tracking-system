import User from '../../models/User.js'


const updateAssignmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { isAssigned } = req.body;
        
        if (typeof isAssigned !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'isAssigned must be a boolean value'
            });
        }
        
        const [updated] = await User.update(
            { isAssigned },
            { where: { id } }
        );
        
        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        const updatedUser = await User.findByPk(id, {
            attributes: { exclude: ['userPassword'] }
        });
        
        res.status(200).json({
            success: true,
            message: `User assignment status updated to ${isAssigned}`,
            data: updatedUser
        });
    } catch (error) {
        console.error('Error updating assignment status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update assignment status'
        });
    }
};
export {updateAssignmentStatus};
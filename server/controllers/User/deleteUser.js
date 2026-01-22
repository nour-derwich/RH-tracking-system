import User from '../../models/User.js'

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Check if user exists
        const user = await User.findByPk(id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        // Soft delete (if paranoid is enabled)
        await user.destroy();
        
        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({
            success: false,
            message: "Failed to delete user",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};


export {deleteUser};
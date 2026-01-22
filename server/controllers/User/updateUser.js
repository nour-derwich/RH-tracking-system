import User from '../../models/User.js'

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Find user
        const user = await User.findByPk(id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        // Prepare update data
        const updateData = {};
        
        // Only allow specific fields to be updated
        if (req.body.userName !== undefined) updateData.userName = req.body.userName;
        if (req.body.userEmail !== undefined) updateData.userEmail = req.body.userEmail;
        if (req.body.gender !== undefined) updateData.gender = req.body.gender;
        if (req.body.address !== undefined) updateData.address = req.body.address;
        if (req.body.role !== undefined) updateData.role = req.body.role;
        if (req.body.isAssigned !== undefined) updateData.isAssigned = req.body.isAssigned;
        
        // If password is being updated, hash it
        if (req.body.userPassword) {
            updateData.userPassword = await bcrypt.hash(req.body.userPassword, 10);
        }
        
        // Update user
        await User.update(updateData, {
            where: { id },
            returning: true,
            individualHooks: true
        });
        
        // Get updated user
        const updatedUser = await User.findByPk(id, {
            attributes: { exclude: ['userPassword'] }
        });
        
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser
        });
        
    } catch (error) {
        console.error('Error updating user:', error);
        
        // Handle validation errors
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: error.errors.map(err => ({
                    field: err.path,
                    message: err.message
                }))
            });
        }
        
        // Handle unique constraint errors
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to update user'
        });
    }
};


export {updateUser};
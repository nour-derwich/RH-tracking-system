import { DataTypes } from 'sequelize';
import { sequelize } from '../config/connectDB.js';

const Recruiter = sequelize.define('Recruiter', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    jobId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'jobs',
            key: 'id'
        }
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    feedbackForm: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
        validate: {
            isArray(value) {
                if (value && !Array.isArray(value)) {
                    throw new Error('feedbackForm must be an array');
                }
            }
        }
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    },
    assignedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    completedAt: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'recruiters',
    timestamps: true,
    paranoid: true,
    indexes: [
        {
            unique: true,
            fields: ['jobId', 'userId'],
            name: 'unique_recruiter_assignment'
        }
    ]
});

export default Recruiter;
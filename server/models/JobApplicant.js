import { DataTypes } from 'sequelize';
import { sequelize } from '../config/connectDB.js';

const JobApplicant = sequelize.define('JobApplicant', {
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
    applicantId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive', 'shortlist', 'rejected'),
        defaultValue: 'active',
        allowNull: false,
    },
    appliedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    updatedBy: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'users',
            key: 'id'
        }
    }
}, {
    tableName: 'job_applicants',
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['jobId', 'applicantId'],
            name: 'unique_job_applicant'
        }
    ]
});

export default JobApplicant;
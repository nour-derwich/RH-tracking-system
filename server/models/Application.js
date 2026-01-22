import { DataTypes } from 'sequelize';
import { sequelize } from '../config/connectDB.js';
import Job from './Job.js';
import User from './User.js';

const Application = sequelize.define('Application', {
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
    candidateId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    applicationStatus: {
        type: DataTypes.ENUM('pending', 'reviewed', 'shortlisted', 'rejected', 'accepted'),
        defaultValue: 'pending',
        allowNull: false,
        validate: {
            isIn: [['pending', 'reviewed', 'shortlisted', 'rejected', 'accepted']]
        }
    },
    applicationForm: {
        type: DataTypes.JSONB,
        defaultValue: [],
        get() {
            const rawValue = this.getDataValue('applicationForm');
            return rawValue ? (typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue) : [];
        },
        set(value) {
            this.setDataValue('applicationForm', 
                Array.isArray(value) ? value : 
                (typeof value === 'string' ? JSON.parse(value) : [])
            );
        }
    },
    candidateFeedback: {
        type: DataTypes.JSONB,
        defaultValue: [],
        get() {
            const rawValue = this.getDataValue('candidateFeedback');
            return rawValue ? (typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue) : [];
        },
        set(value) {
            this.setDataValue('candidateFeedback', 
                Array.isArray(value) ? value : 
                (typeof value === 'string' ? JSON.parse(value) : [])
            );
        }
    },
    appliedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    reviewedAt: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'applications',
    timestamps: true,
    paranoid: true,
    indexes: [
        {
            unique: true,
            fields: ['jobId', 'candidateId'],
            name: 'unique_application'
        },
        {
            fields: ['applicationStatus']
        },
        {
            fields: ['createdAt']
        }
    ]
});

Application.associate = function(models) {
    Application.belongsTo(models.Job, { 
        foreignKey: 'jobId', 
        as: 'job',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });
    
    Application.belongsTo(models.User, { 
        foreignKey: 'candidateId', 
        as: 'candidate',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });
};

export default Application;
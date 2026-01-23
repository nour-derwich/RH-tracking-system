import { DataTypes } from 'sequelize';
import { sequelize } from '../config/connectDB.js';
import User from './User.js';
import Application from './Application.js';
import JobApplicant from './JobApplicant.js';

const Job = sequelize.define('Job', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    jobTitle: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [3, 200]
        }
    },
    employmentType: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            isIn: [['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Temporary', 'Freelance']]
        }
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [2, 100]
        }
    },
    salary: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [10, 5000]
        }
    },
    applicationFormQuestions: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
        validate: {
            isArray(value) {
                if (value && !Array.isArray(value)) {
                    throw new Error('applicationFormQuestions must be an array');
                }
            }
        }
    },
    applicationFormAnswers: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
        validate: {
            isArray(value) {
                if (value && !Array.isArray(value)) {
                    throw new Error('applicationFormAnswers must be an array');
                }
            }
        }
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    },
    postedBy: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    company: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    requirements: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    benefits: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'jobs',
    timestamps: true,
    paranoid: true,
    indexes: [
        {
            fields: ['jobTitle']
        },
        {
            fields: ['location']
        },
        {
            fields: ['employmentType']
        },
        {
            fields: ['isActive']
        }
    ]
});

// Virtual getter for backward compatibility
Object.defineProperty(Job.prototype, 'applicationForm', {
    get() {
        return {
            question: this.applicationFormQuestions || [],
            answer: this.applicationFormAnswers || []
        };
    },
    set(value) {
        if (value && typeof value === 'object') {
            this.applicationFormQuestions = value.question || [];
            this.applicationFormAnswers = value.answer || [];
        }
    }
});

Job.associate = function(models) {
    Job.hasMany(models.Application, { 
        foreignKey: 'jobId', 
        as: 'applications',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });
    
    Job.belongsTo(models.User, { 
        foreignKey: 'postedBy', 
        as: 'postedByUser',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    });
    
    Job.belongsToMany(models.User, {
        through: models.JobApplicant,
        foreignKey: 'jobId',
        otherKey: 'applicantId',
        as: 'jobApplicants'
    });
};

export default Job;
// models/User.js
import { sequelize } from '../config/connectDB.js';
import { DataTypes } from 'sequelize';

const User = sequelize.define('User', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    userName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    userEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    userPassword: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    gender: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    address: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM('employer', 'coordinator', 'recruiter', 'candidate'),
        defaultValue: 'candidate',
    },
    isAssigned: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    },
    lastLogin: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    // CV/Resume fields
    cvUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    cvFileName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    cvOriginalName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    cvSize: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    cvMimeType: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    // ATS Parsed Data
    parsedResumeData: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: null,
    },
    skills: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
    },
    experienceYears: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    educationLevel: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    certifications: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
    },
    languages: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
    },
    linkedinUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    githubUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    portfolioUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    atsScore: {
        type: DataTypes.FLOAT,
        allowNull: true,
        defaultValue: 0,
    },
    lastCvUpdate: {
        type: DataTypes.DATE,
        allowNull: true,
    }
}, {
    tableName: 'users',
    timestamps: true,
    defaultScope: {
        attributes: { exclude: ['userPassword'] }
    }
});

User.associate = function(models) {
    User.hasMany(models.Job, { 
        foreignKey: 'postedBy', 
        as: 'postedJobs',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    });
    
    User.hasMany(models.Application, { 
        foreignKey: 'candidateId', 
        as: 'applications',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });
    
    User.belongsToMany(models.Job, {
        through: models.JobApplicant,
        foreignKey: 'applicantId',
        otherKey: 'jobId',
        as: 'appliedJobs'
    });
};

export default User;
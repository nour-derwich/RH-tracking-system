// models/index.js - Simple version
import { sequelize } from '../config/connectDB.js';
import { DataTypes } from 'sequelize';

// Create models without circular dependencies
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
    allowNull: false,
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
  }
}, {
  tableName: 'users',
  timestamps: true,
  defaultScope: {
    attributes: { exclude: ['userPassword'] }
  }
});

const Job = sequelize.define('Job', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  jobTitle: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  employmentType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  salary: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  applicationFormQuestions: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  applicationFormAnswers: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  postedBy: {
    type: DataTypes.UUID,
    allowNull: true,
  }
}, {
  tableName: 'jobs',
  timestamps: true,
});

const Application = sequelize.define('Application', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  jobId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  candidateId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  applicationStatus: {
    type: DataTypes.ENUM('pending', 'reviewed', 'shortlisted', 'rejected', 'accepted'),
    defaultValue: 'pending',
    allowNull: false,
  },
  applicationForm: {
    type: DataTypes.JSONB,
    defaultValue: [],
  },
  candidateFeedback: {
    type: DataTypes.JSONB,
    defaultValue: [],
  },
  appliedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  reviewedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  }
}, {
  tableName: 'applications',
  timestamps: true,
});

const Recruiter = sequelize.define('Recruiter', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  jobId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  feedbackForm: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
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
  }
}, {
  tableName: 'recruiters',
  timestamps: true,
});

const JobApplicant = sequelize.define('JobApplicant', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  jobId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  applicantId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'shortlist', 'rejected'),
    defaultValue: 'active',
  },
  appliedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }
}, {
  tableName: 'job_applicants',
  timestamps: true,
});

// Define associations
function initAssociations() {
  // User - Job (Many-to-Many through JobApplicant)
  User.belongsToMany(Job, {
    through: JobApplicant,
    as: 'appliedJobs',
    foreignKey: 'applicantId',
    otherKey: 'jobId'
  });
  
  Job.belongsToMany(User, {
    through: JobApplicant,
    as: 'applicants',
    foreignKey: 'jobId',
    otherKey: 'applicantId'
  });
  
  // User - Application (One-to-Many)
  User.hasMany(Application, {
    foreignKey: 'candidateId',
    as: 'applications'
  });
  
  Application.belongsTo(User, {
    foreignKey: 'candidateId',
    as: 'candidate'
  });
  
  // Job - Application (One-to-Many)
  Job.hasMany(Application, {
    foreignKey: 'jobId',
    as: 'applications'
  });
  
  Application.belongsTo(Job, {
    foreignKey: 'jobId',
    as: 'job'
  });
  
  // User - Recruiter (One-to-Many)
  User.hasMany(Recruiter, {
    foreignKey: 'userId',
    as: 'recruiterAssignments'
  });
  
  Recruiter.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
  });
  
  // Job - Recruiter (One-to-Many)
  Job.hasMany(Recruiter, {
    foreignKey: 'jobId',
    as: 'recruiterAssignments'
  });
  
  Recruiter.belongsTo(Job, {
    foreignKey: 'jobId',
    as: 'job'
  });
}

// Export everything
export {
  sequelize,
  User,
  Job,
  Application,
  Recruiter,
  JobApplicant,
  initAssociations
};
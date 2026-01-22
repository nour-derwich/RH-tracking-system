// models/initAssociations.js
import Application from './Application.js';
import Job from './Job.js';
import User from './User.js';
import Recruiter from './Recruiter.js';
import JobApplicant from './JobApplicant.js';

export function initAssociations() {
    // Application associations
    Application.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });
    Application.belongsTo(User, { foreignKey: 'candidateId', as: 'candidate' });
    
    // Job associations
    Job.hasMany(Application, { foreignKey: 'jobId', as: 'applications' });
    Job.belongsTo(User, { foreignKey: 'postedBy', as: 'postedByUser' });
    
    // User associations
    User.hasMany(Application, { foreignKey: 'candidateId', as: 'applications' });
    User.hasMany(Job, { foreignKey: 'postedBy', as: 'postedJobs' });
    
    // Recruiter associations
    Recruiter.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });
    Recruiter.belongsTo(User, { foreignKey: 'userId', as: 'user' });
    
    // JobApplicant associations (Many-to-Many between User and Job)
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
    
    console.log('✅ All model associations initialized');
}
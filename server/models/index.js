// models/index.js
import { sequelize } from '../config/connectDB.js';

// Import models
import User from './User.js';
import Job from './Job.js';
import Application from './Application.js';
import Recruiter from './Recruiter.js';
import JobApplicant from './JobApplicant.js';

// Collect all models
const models = {
  User,
  Job,
  Application,
  Recruiter,
  JobApplicant
};

// Initialize associations for each model
Object.keys(models).forEach(modelName => {
  if (models[modelName] && typeof models[modelName].associate === 'function') {
    models[modelName].associate(models);
  }
});

console.log('✅ All model associations initialized');

// Export everything
export {
  sequelize,
  User,
  Job,
  Application,
  Recruiter,
  JobApplicant
};
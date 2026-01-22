import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { sequelize } from '../config/connectDB.js';
import bcrypt from 'bcryptjs';

dotenv.config();

async function migrateFromMongoDB() {
  console.log('🚀 Starting data migration from MongoDB to PostgreSQL...\n');
  
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URL || 'mongodb://localhost:27017/jobportal', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');
    
    // Connect to PostgreSQL
    await sequelize.authenticate();
    console.log('✅ Connected to PostgreSQL');
    
    // Sync PostgreSQL models
    await sequelize.sync({ force: false });
    console.log('✅ PostgreSQL models synchronized\n');
    
    // Import models after sync
    const User = await import('../models/User.js');
    const Job = await import('../models/Job.js');
    const Application = await import('../models/Application.js');
    const Recruiter = await import('../models/Recruiter.js');
    
    // Define MongoDB schemas (for reading)
    const mongoUserSchema = new mongoose.Schema({}, { strict: false });
    const mongoJobSchema = new mongoose.Schema({}, { strict: false });
    const mongoApplicationSchema = new mongoose.Schema({}, { strict: false });
    const mongoRecruiterSchema = new mongoose.Schema({}, { strict: false });
    
    const MongoUser = mongoose.model('User', mongoUserSchema);
    const MongoJob = mongoose.model('Job', mongoJobSchema);
    const MongoApplication = mongoose.model('Application', mongoApplicationSchema);
    const MongoRecruiter = mongoose.model('Recruiter', mongoRecruiterSchema);
    
    // Migrate Users
    console.log('👥 Migrating users...');
    const mongoUsers = await MongoUser.find({});
    let userMigrationCount = 0;
    
    for (const mongoUser of mongoUsers) {
      try {
        // Check if user already exists in PostgreSQL
        const existingUser = await User.default.findOne({
          where: { userEmail: mongoUser.userEmail }
        });
        
        if (!existingUser) {
          // Hash password if it exists
          let hashedPassword = mongoUser.userPassword;
          if (mongoUser.userPassword && !mongoUser.userPassword.startsWith('$2b$')) {
            hashedPassword = await bcrypt.hash(mongoUser.userPassword, 10);
          }
          
          await User.default.create({
            userName: mongoUser.userName,
            userEmail: mongoUser.userEmail,
            userPassword: hashedPassword || await bcrypt.hash('defaultPassword123', 10),
            gender: mongoUser.gender || 'Prefer not to say',
            address: mongoUser.address || 'Not specified',
            role: mongoUser.role || 'candidate',
            isAssigned: mongoUser.isAssigned || false,
            phone: mongoUser.phone,
            skills: mongoUser.skills || [],
            experience: mongoUser.experience,
            education: mongoUser.education,
            createdAt: mongoUser.createdAt,
            updatedAt: mongoUser.updatedAt
          });
          
          userMigrationCount++;
        }
      } catch (error) {
        console.error(`Error migrating user ${mongoUser.userEmail}:`, error.message);
      }
    }
    console.log(`✅ Migrated ${userMigrationCount} users\n`);
    
    // Migrate Jobs
    console.log('💼 Migrating jobs...');
    const mongoJobs = await MongoJob.find({});
    let jobMigrationCount = 0;
    
    for (const mongoJob of mongoJobs) {
      try {
        // Handle applicationForm structure
        let applicationFormQuestions = [];
        let applicationFormAnswers = [];
        
        if (mongoJob.applicationForm) {
          if (Array.isArray(mongoJob.applicationForm.question)) {
            applicationFormQuestions = mongoJob.applicationForm.question;
          }
          if (Array.isArray(mongoJob.applicationForm.answer)) {
            applicationFormAnswers = mongoJob.applicationForm.answer;
          }
        }
        
        await Job.default.create({
          jobTitle: mongoJob.jobTitle,
          employmentType: mongoJob.employmentType,
          location: mongoJob.location,
          salary: mongoJob.salary,
          description: mongoJob.description,
          applicationFormQuestions,
          applicationFormAnswers,
          isActive: mongoJob.isActive !== false,
          company: mongoJob.company,
          requirements: mongoJob.requirements,
          benefits: mongoJob.benefits,
          createdAt: mongoJob.createdAt,
          updatedAt: mongoJob.updatedAt
        });
        
        jobMigrationCount++;
      } catch (error) {
        console.error(`Error migrating job ${mongoJob.jobTitle}:`, error.message);
      }
    }
    console.log(`✅ Migrated ${jobMigrationCount} jobs\n`);
    
    console.log('🎉 Migration completed!');
    console.log('\n📋 Next steps:');
    console.log('1. Set up associations manually if needed');
    console.log('2. Run: npm run seed to add any missing data');
    console.log('3. Start server: npm start');
    
  } catch (error) {
    console.error('❌ Migration error:', error);
  } finally {
    // Close connections
    await mongoose.disconnect();
    await sequelize.close();
    console.log('\n🔌 Database connections closed');
  }
}

// Run migration if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  migrateFromMongoDB();
}

export { migrateFromMongoDB };
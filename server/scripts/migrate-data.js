// scripts/migrate-db.js
import { sequelize } from '../config/connectDB.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function migrateDatabase() {
  try {
    console.log('🚀 Starting database migration...');
    console.log('========================================');
    
    // Test connection
    await sequelize.authenticate();
    console.log('✅ Database connection established');
    
    // Import models to register them with Sequelize
    console.log('📦 Loading models...');
    
    // Import all models
    await import('../models/User.js');
    await import('../models/Job.js');
    await import('../models/Application.js');
    await import('../models/Recruiter.js');
    await import('../models/JobApplicant.js');
    
    // Import index to setup associations
    console.log('🔗 Setting up associations...');
    await import('../models/index.js');
    
    // Migration options
    const migrationOptions = { alter: true }; // Safe migration - keeps data
    
    // For development with empty database, you can use:
    // const migrationOptions = { force: true }; // Drops and recreates all tables
    
    console.log('🔄 Syncing database with alter option...');
    console.log('⚠️  This will update foreign key constraints to match new aliases');
    
    await sequelize.sync(migrationOptions);
    
    console.log('========================================');
    console.log('✅ Migration completed successfully!');
    console.log('✅ Database is ready with updated associations.');
    
    // Optional: Verify the associations
    console.log('\n📋 Current Application associations:');
    const Application = (await import('../models/Application.js')).default;
    console.log(Object.keys(Application.associations || {}));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

// Run migration
migrateDatabase();
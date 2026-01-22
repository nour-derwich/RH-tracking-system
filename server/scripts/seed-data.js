import { sequelize, User, Job, Application, Recruiter, JobApplicant } from '../models/index.js';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

async function seedForce() {
  console.log('🚀 FORCE Seeding database - DROPPING ALL TABLES...\n');
  
  try {
    // 1. AUTHENTICATE FIRST
    await sequelize.authenticate();
    console.log('✅ Connected to PostgreSQL');
    
    // 2. SYNC WITH FORCE:TRUE (DROPS AND RECREATES ALL TABLES)
    console.log('🔥 Dropping all tables and recreating schema...');
    await sequelize.sync({ force: true });
    console.log('✅ Database schema recreated (force sync)');
    
    // 3. CREATE ADMIN USER (for testing n8n workflows)
    console.log('\n👑 Creating admin/system user...');
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const adminUser = await User.create({
      userName: 'System Admin',
      userEmail: 'admin@ats.com',
      userPassword: adminPassword,
      gender: 'Male',
      address: 'System Address',
      role: 'employer',
      isAssigned: false,
      phone: '+1234567890'
    });
    console.log('✅ Admin user created:', adminUser.userEmail);
    
    // 4. CREATE SAMPLE CANDIDATES
    console.log('\n👥 Creating sample candidates...');
    const candidates = await User.bulkCreate([
      {
        userName: 'John Developer',
        userEmail: 'john.dev@example.com',
        userPassword: await bcrypt.hash('Candidate@123', 10),
        gender: 'Male',
        address: '123 Tech Street, San Francisco, CA',
        role: 'candidate',
        isAssigned: false,
        phone: '+14155551234',
        linkedinUrl: 'https://linkedin.com/in/johndev',
        githubUrl: 'https://github.com/johndev',
        skills: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'AWS'],
        experienceYears: 5,
        educationLevel: 'Bachelor of Computer Science',
        atsScore: 8.5,
        lastCvUpdate: new Date()
      },
      {
        userName: 'Jane Designer',
        userEmail: 'jane.design@example.com',
        userPassword: await bcrypt.hash('Candidate@123', 10),
        gender: 'Female',
        address: '456 Creative Ave, New York, NY',
        role: 'candidate',
        isAssigned: true,
        phone: '+12125551234',
        linkedinUrl: 'https://linkedin.com/in/janedesign',
        portfolioUrl: 'https://janedesignportfolio.com',
        skills: ['Figma', 'UI/UX Design', 'Adobe Creative Suite', 'Prototyping'],
        experienceYears: 3,
        educationLevel: 'Bachelor of Design',
        atsScore: 7.2,
        lastCvUpdate: new Date()
      },
      {
        userName: 'Alex Manager',
        userEmail: 'alex.pm@example.com',
        userPassword: await bcrypt.hash('Candidate@123', 10),
        gender: 'Other',
        address: '789 Business Blvd, Austin, TX',
        role: 'candidate',
        isAssigned: false,
        phone: '+15125551234',
        linkedinUrl: 'https://linkedin.com/in/alexpm',
        skills: ['Product Management', 'Agile', 'JIRA', 'Data Analysis', 'Team Leadership'],
        experienceYears: 8,
        educationLevel: 'MBA',
        atsScore: 9.0,
        lastCvUpdate: new Date()
      }
    ], { validate: true });
    console.log(`✅ Created ${candidates.length} candidates`);
    
    // 5. CREATE SAMPLE EMPLOYERS AND RECRUITERS
    console.log('\n💼 Creating employers and recruiters...');
    const employers = await User.bulkCreate([
      {
        userName: 'TechCorp HR',
        userEmail: 'hr@techcorp.com',
        userPassword: await bcrypt.hash('Employer@123', 10),
        gender: 'Prefer not to say',
        address: '1000 Innovation Drive, Silicon Valley, CA',
        role: 'employer',
        isAssigned: false,
        phone: '+16505551234'
      },
      {
        userName: 'Recruiter Pro',
        userEmail: 'recruiter@pro.com',
        userPassword: await bcrypt.hash('Recruiter@123', 10),
        gender: 'Female',
        address: '500 Talent Street, Chicago, IL',
        role: 'recruiter',
        isAssigned: true,
        phone: '+13125551234'
      },
      {
        userName: 'Hiring Coordinator',
        userEmail: 'coordinator@company.com',
        userPassword: await bcrypt.hash('Coordinator@123', 10),
        gender: 'Male',
        address: '200 Hiring Ave, Boston, MA',
        role: 'coordinator',
        isAssigned: false,
        phone: '+16175551234'
      }
    ], { validate: true });
    console.log(`✅ Created ${employers.length} employers/recruiters`);
    
    // 6. CREATE SAMPLE JOBS
    console.log('\n💼 Creating sample jobs...');
    const jobs = await Job.bulkCreate([
      {
        jobTitle: 'Senior Full Stack Developer',
        employmentType: 'Full-time',
        location: 'Remote',
        salary: '$120,000 - $150,000',
        description: 'Looking for a senior developer with 5+ years experience in modern web technologies. You will work on our core product using React, Node.js, and PostgreSQL.',
        applicationFormQuestions: [
          'Years of experience with React?',
          'Experience with PostgreSQL?',
          'Link to your GitHub profile',
          'Why do you want to join our team?'
        ],
        applicationFormAnswers: ['Number', 'Text', 'URL', 'Text'],
        postedBy: employers[0].id,
        company: 'TechCorp Inc.',
        requirements: '5+ years with React/Node.js, PostgreSQL experience, Strong CS fundamentals',
        benefits: 'Remote work, Health insurance, Stock options, Learning budget',
        isActive: true
      },
      {
        jobTitle: 'Product Designer',
        employmentType: 'Full-time',
        location: 'New York, NY (Hybrid)',
        salary: '$90,000 - $120,000',
        description: 'Join our design team to create beautiful, intuitive user experiences for our enterprise SaaS platform.',
        applicationFormQuestions: [
          'Link to your portfolio',
          'Experience with Figma?',
          'Describe your design process',
          'What design tools do you use?'
        ],
        applicationFormAnswers: ['URL', 'Text', 'Text', 'Multiple Choice'],
        postedBy: employers[0].id,
        company: 'Design Studio LLC',
        requirements: '3+ years UI/UX design, Figma proficiency, Strong portfolio',
        benefits: 'Hybrid work, Creative freedom, Latest tools, Team events',
        isActive: true
      },
      {
        jobTitle: 'Technical Product Manager',
        employmentType: 'Contract',
        location: 'San Francisco, CA',
        salary: '$80 - $120/hour',
        description: 'Lead product strategy for our developer tools platform. Work closely with engineering to define and deliver features.',
        applicationFormQuestions: [
          'Years of PM experience?',
          'Technical background?',
          'How do you prioritize features?',
          'Experience with Agile/Scrum?'
        ],
        applicationFormAnswers: ['Number', 'Text', 'Text', 'Text'],
        postedBy: employers[0].id,
        company: 'Startup Innovations',
        requirements: '5+ years PM, Technical background, Agile methodology',
        benefits: 'Competitive rate, Project-based, Potential for full-time',
        isActive: true
      }
    ], { validate: true });
    console.log(`✅ Created ${jobs.length} jobs`);
    
    // 7. CREATE SAMPLE APPLICATIONS
    console.log('\n📄 Creating sample applications...');
    const applications = await Application.bulkCreate([
      {
        jobId: jobs[0].id,
        candidateId: candidates[0].id,
        applicationStatus: 'pending',
        applicationForm: [
          { question: 'Years of experience with React?', answer: '5 years' },
          { question: 'Experience with PostgreSQL?', answer: 'Extensive experience with complex queries' },
          { question: 'Link to your GitHub profile', answer: 'https://github.com/johndev' },
          { question: 'Why do you want to join our team?', answer: 'Excited about your product and remote culture' }
        ],
        candidateFeedback: [
          { question: 'Application process feedback', answer: 'Smooth and professional' }
        ],
        appliedAt: new Date('2024-01-15'),
        notes: 'Strong technical match, good GitHub profile'
      },
      {
        jobId: jobs[1].id,
        candidateId: candidates[1].id,
        applicationStatus: 'shortlisted',
        applicationForm: [
          { question: 'Link to your portfolio', answer: 'https://janedesignportfolio.com' },
          { question: 'Experience with Figma?', answer: '3 years professional experience' }
        ],
        appliedAt: new Date('2024-01-10'),
        reviewedAt: new Date('2024-01-12'),
        notes: 'Excellent portfolio, good design sense'
      },
      {
        jobId: jobs[2].id,
        candidateId: candidates[2].id,
        applicationStatus: 'reviewed',
        applicationForm: [
          { question: 'Years of PM experience?', answer: '8 years' },
          { question: 'Technical background?', answer: 'Computer Science degree' }
        ],
        appliedAt: new Date('2024-01-05'),
        reviewedAt: new Date('2024-01-08'),
        notes: 'Strong PM background, good technical understanding'
      }
    ], { validate: true });
    console.log(`✅ Created ${applications.length} applications`);
    
    // 8. CREATE SAMPLE RECRUITERS ASSIGNMENTS
    console.log('\n👔 Creating recruiter assignments...');
    const recruiters = await Recruiter.bulkCreate([
      {
        jobId: jobs[0].id,
        userId: employers[1].id,
        feedbackForm: [
          'Technical skills assessment',
          'Communication skills',
          'Cultural fit'
        ],
        isActive: true,
        assignedAt: new Date('2024-01-01'),
        notes: 'Primary recruiter for developer positions'
      },
      {
        jobId: jobs[1].id,
        userId: employers[2].id,
        feedbackForm: [
          'Design portfolio review',
          'UX thinking',
          'Collaboration skills'
        ],
        isActive: true,
        assignedAt: new Date('2024-01-02'),
        notes: 'Coordinating design team interviews'
      }
    ], { validate: true });
    console.log(`✅ Created ${recruiters.length} recruiter assignments`);
    
    // 9. CREATE JOB APPLICANT RELATIONSHIPS
    console.log('\n🔗 Creating job applicant relationships...');
    const jobApplicants = await JobApplicant.bulkCreate([
      {
        jobId: jobs[0].id,
        applicantId: candidates[0].id,
        status: 'active',
        appliedAt: new Date('2024-01-15')
      },
      {
        jobId: jobs[1].id,
        applicantId: candidates[1].id,
        status: 'shortlist',
        appliedAt: new Date('2024-01-10')
      },
      {
        jobId: jobs[2].id,
        applicantId: candidates[2].id,
        status: 'active',
        appliedAt: new Date('2024-01-05')
      }
    ], { validate: true });
    console.log(`✅ Created ${jobApplicants.length} job applicant records`);
    
    // 10. SUMMARY
    console.log('\n🎉 FORCE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(50));
    console.log('📊 DATABASE SUMMARY:');
    console.log(`   Total Users: ${candidates.length + employers.length + 1} (incl. admin)`);
    console.log(`   - Candidates: ${candidates.length}`);
    console.log(`   - Employers/Recruiters: ${employers.length}`);
    console.log(`   - Admin: 1`);
    console.log(`   Jobs: ${jobs.length}`);
    console.log(`   Applications: ${applications.length}`);
    console.log(`   Recruiter Assignments: ${recruiters.length}`);
    console.log('='.repeat(50));
    
    console.log('\n🔑 TEST CREDENTIALS:');
    console.log('   Admin: admin@ats.com / Admin@123');
    console.log('   Candidate 1: john.dev@example.com / Candidate@123');
    console.log('   Candidate 2: jane.design@example.com / Candidate@123');
    console.log('   Candidate 3: alex.pm@example.com / Candidate@123');
    console.log('   Employer: hr@techcorp.com / Employer@123');
    console.log('   Recruiter: recruiter@pro.com / Recruiter@123');
    
    console.log('\n📁 CV FIELDS PRE-POPULATED:');
    console.log('   • All candidates have skills arrays');
    console.log('   • experienceYears and educationLevel set');
    console.log('   • atsScore pre-populated (simulated)');
    console.log('   • lastCvUpdate timestamp set');
    
    console.log('\n🚀 Ready for n8n integration!');
    console.log('\n💡 Next steps:');
    console.log('   1. Start n8n: npx n8n');
    console.log('   2. Start your server: npm start');
    console.log('   3. Test login with above credentials');
    console.log('   4. Upload CVs to trigger n8n workflow');
    
  } catch (error) {
    console.error('\n❌ FORCE SEEDING FAILED:', error.message);
    console.error('\nStack trace:', error.stack);
    
    if (error.errors) {
      console.error('\nValidation errors:');
      error.errors.forEach(err => {
        console.error(`   ${err.path}: ${err.message}`);
      });
    }
    
    process.exit(1);
  } finally {
    // Close connection
    await sequelize.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the force seed
seedForce();
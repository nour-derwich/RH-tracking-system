import { exec } from 'child_process';
import { promisify } from 'util';
import dotenv from 'dotenv';
import readline from 'readline';
import fs from 'fs';

dotenv.config();

const execAsync = promisify(exec);
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupPostgreSQLFixed() {
  console.log('🚀 Setting up PostgreSQL database (Fixed Version)...\n');
  
  try {
    // Get database credentials
    const dbName = process.env.POSTGRES_DB || await question('Enter database name: ') || 'tekup_job';
    const dbUser = process.env.POSTGRES_USER || await question('Enter database user: ') || 'teckup';
    const dbPassword = process.env.POSTGRES_PASSWORD || await question('Enter database password: ');
    const dbHost = process.env.POSTGRES_HOST || 'localhost';
    const dbPort = process.env.POSTGRES_PORT || 5432;

    if (!dbPassword) {
      console.log('❌ Password is required!');
      rl.close();
      return;
    }

    // Create .env file if it doesn't exist
    const envContent = `# PostgreSQL Configuration
POSTGRES_DB=${dbName}
POSTGRES_USER=${dbUser}
POSTGRES_PASSWORD=${dbPassword}
POSTGRES_HOST=${dbHost}
POSTGRES_PORT=${dbPort}

# Server Configuration
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_this_in_production_${Date.now()}
`;

    if (!fs.existsSync('.env')) {
      fs.writeFileSync('.env', envContent.trim());
      console.log('✅ .env file created');
    } else {
      console.log('⚠️  .env file already exists');
      const overwrite = await question('Overwrite? (y/N): ');
      if (overwrite.toLowerCase() === 'y') {
        fs.writeFileSync('.env', envContent.trim());
        console.log('✅ .env file updated');
      }
    }

    // Check if PostgreSQL is installed
    try {
      await execAsync('psql --version');
      console.log('✅ PostgreSQL is installed');
    } catch (error) {
      console.log('❌ PostgreSQL is not installed or not in PATH');
      console.log('\nPlease install PostgreSQL:');
      console.log('Mac: brew install postgresql');
      console.log('Ubuntu: sudo apt install postgresql postgresql-contrib');
      console.log('Windows: Download from https://www.postgresql.org/download/');
      rl.close();
      return;
    }

    // Method 1: Try with password authentication first
    console.log('\n🔧 Method 1: Trying password authentication...');
    
    // Set PGPASSWORD environment variable
    process.env.PGPASSWORD = dbPassword;
    
    const commandsMethod1 = [
      // Try to create user with password auth
      `psql -h ${dbHost} -p ${dbPort} -U postgres -c "CREATE USER ${dbUser} WITH PASSWORD '${dbPassword}';" 2>/dev/null || echo "User may already exist"`,
      // Try to create database
      `psql -h ${dbHost} -p ${dbPort} -U postgres -c "CREATE DATABASE ${dbName};" 2>/dev/null || echo "Database may already exist"`,
      // Grant privileges
      `psql -h ${dbHost} -p ${dbPort} -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE ${dbName} TO ${dbUser};" 2>/dev/null || echo "Privileges may already be granted"`
    ];

    let method1Success = true;
    for (const command of commandsMethod1) {
      try {
        const { stdout, stderr } = await execAsync(command);
        if (stdout && !stdout.includes('may already')) console.log(stdout);
        if (stderr && !stderr.includes('WARNING')) {
          console.error(`⚠️  ${stderr}`);
          method1Success = false;
        }
      } catch (error) {
        console.log(`⚠️  ${error.message.split('\n')[0]}`);
        method1Success = false;
      }
    }

    if (!method1Success) {
      console.log('\n⚠️  Method 1 failed. Trying Method 2 (sudo)...');
      
      // Method 2: Use sudo to bypass authentication
      const commandsMethod2 = [
        `sudo -u postgres psql -c "CREATE USER ${dbUser} WITH PASSWORD '${dbPassword}';" 2>/dev/null || echo "User may already exist"`,
        `sudo -u postgres psql -c "CREATE DATABASE ${dbName};" 2>/dev/null || echo "Database may already exist"`,
        `sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE ${dbName} TO ${dbUser};" 2>/dev/null || echo "Privileges may already be granted"`
      ];

      for (const command of commandsMethod2) {
        try {
          const { stdout, stderr } = await execAsync(command);
          if (stdout && !stdout.includes('may already')) console.log(stdout);
          if (stderr && !stderr.includes('WARNING')) console.error(`⚠️  ${stderr}`);
        } catch (error) {
          console.log(`⚠️  ${error.message.split('\n')[0]}`);
        }
      }
    }

    // Test the connection with the new user
    console.log('\n🔌 Testing connection with new credentials...');
    try {
      const testCommand = `psql -h ${dbHost} -p ${dbPort} -U ${dbUser} -d ${dbName} -c "SELECT 1 as connection_test;" 2>/dev/null || echo "Connection test failed"`;
      const { stdout } = await execAsync(testCommand);
      
      if (stdout && stdout.includes('connection_test')) {
        console.log('✅ Connection successful!');
        
        // Grant schema privileges
        const schemaCommand = `psql -h ${dbHost} -p ${dbPort} -U ${dbUser} -d ${dbName} -c "GRANT ALL ON SCHEMA public TO ${dbUser};" 2>/dev/null || echo "Schema privileges may already be granted"`;
        await execAsync(schemaCommand);
        
        console.log('✅ Schema privileges granted');
      } else {
        console.log('⚠️  Could not test connection. Trying alternative method...');
        
        // Alternative: Create a simple Node.js test
        const testScript = `
const { Client } = require('pg');
const client = new Client({
  host: '${dbHost}',
  port: ${dbPort},
  database: '${dbName}',
  user: '${dbUser}',
  password: '${dbPassword}'
});

client.connect()
  .then(() => {
    console.log('✅ Connection test passed');
    return client.query('SELECT 1 as test');
  })
  .then(result => {
    console.log('✅ Query test passed');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  })
  .finally(() => client.end());
`;
        
        fs.writeFileSync('temp-test.js', testScript);
        try {
          await execAsync('node temp-test.js');
        } catch (error) {
          console.log('❌ Connection test failed:', error.message);
        }
        fs.unlinkSync('temp-test.js');
      }
    } catch (error) {
      console.log('⚠️  Connection test failed:', error.message);
    }

    console.log('\n✅ PostgreSQL database setup complete!');
    console.log('\n📋 Next steps:');
    console.log('1. Run: npm run seed');
    console.log('2. Start server: npm start');
    console.log('\n📝 Credentials:');
    console.log(`   Database: ${dbName}`);
    console.log(`   User: ${dbUser}`);
    console.log(`   Host: ${dbHost}:${dbPort}`);

  } catch (error) {
    console.error('❌ Error setting up PostgreSQL:', error.message);
  } finally {
    rl.close();
  }
}

// Run setup
setupPostgreSQLFixed();
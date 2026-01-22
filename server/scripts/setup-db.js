// scripts/fix-auth.js
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';

const execAsync = promisify(exec);

async function fixPostgreSQLAuth() {
  console.log('🔧 Fixing PostgreSQL Authentication...\n');
  
  try {
    // Backup current config
    await execAsync('sudo cp /etc/postgresql/*/main/pg_hba.conf /etc/postgresql/*/main/pg_hba.conf.backup');
    console.log('✅ Config backed up');
    
    // Read current config
    const configPath = '/etc/postgresql/*/main/pg_hba.conf';
    let config = await execAsync(`sudo cat ${configPath}`);
    
    // Replace peer with md5 for local connections
    const updatedConfig = config.stdout
      .replace(/local\s+all\s+all\s+peer/g, 'local   all             all                                     md5')
      .replace(/local\s+all\s+postgres\s+peer/g, 'local   all             postgres                              md5');
    
    // Write updated config
    fs.writeFileSync('/tmp/pg_hba.conf.fixed', updatedConfig);
    await execAsync(`sudo cp /tmp/pg_hba.conf.fixed ${configPath}`);
    
    console.log('✅ Updated pg_hba.conf');
    
    // Reload PostgreSQL
    await execAsync('sudo service postgresql reload');
    console.log('✅ PostgreSQL reloaded');
    
    console.log('\n📋 Now try running: npm run setup-db');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n💡 Manual fix required:');
    console.log('1. Edit /etc/postgresql/*/main/pg_hba.conf');
    console.log('2. Change "peer" to "md5" for local connections');
    console.log('3. Run: sudo service postgresql reload');
  }
}

fixPostgreSQLAuth();
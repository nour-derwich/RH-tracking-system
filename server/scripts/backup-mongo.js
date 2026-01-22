import { exec } from 'child_process';
import { promisify } from 'util';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const execAsync = promisify(exec);

async function backupMongoDB() {
  console.log('💾 Creating MongoDB backup...\n');
  
  const backupDir = 'mongodb-backups';
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupName = `backup-${timestamp}`;
  const backupPath = path.join(backupDir, backupName);
  
  // Create backup directory if it doesn't exist
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
  
  const mongoUri = process.env.MONGODB_URL || 'mongodb://localhost:27017/your_db';
  
  try {
    // Use mongodump for backup
    const command = `mongodump --uri="${mongoUri}" --out="${backupPath}"`;
    
    console.log(`Running: ${command}`);
    const { stdout, stderr } = await execAsync(command);
    
    if (stdout) console.log(stdout);
    if (stderr) console.error(stderr);
    
    // Create a compressed archive
    const archiveCommand = `tar -czf "${backupPath}.tar.gz" -C "${backupDir}" "${backupName}"`;
    await execAsync(archiveCommand);
    
    // Remove the uncompressed backup
    fs.rmSync(backupPath, { recursive: true, force: true });
    
    console.log(`\n✅ Backup created: ${backupPath}.tar.gz`);
    console.log(`📁 Location: ${path.resolve(backupDir)}`);
    
    // List all backups
    const backups = fs.readdirSync(backupDir)
      .filter(file => file.endsWith('.tar.gz'))
      .sort()
      .reverse();
    
    console.log('\n📋 Available backups:');
    backups.slice(0, 5).forEach(backup => {
      const stats = fs.statSync(path.join(backupDir, backup));
      console.log(`  ${backup} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
    });
    
    // Clean up old backups (keep last 10)
    if (backups.length > 10) {
      const oldBackups = backups.slice(10);
      oldBackups.forEach(backup => {
        fs.unlinkSync(path.join(backupDir, backup));
        console.log(`🗑️  Deleted old backup: ${backup}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Backup failed:', error.message);
    console.log('\n🔧 Alternative: Export collections to JSON');
    
    // Alternative JSON export
    try {
      const exportDir = path.join(backupDir, 'json-export', timestamp);
      if (!fs.existsSync(exportDir)) {
        fs.mkdirSync(exportDir, { recursive: true });
      }
      
      // You would need to implement collection-specific exports here
      console.log(`📁 JSON export directory: ${exportDir}`);
      
    } catch (exportError) {
      console.error('❌ JSON export also failed:', exportError.message);
    }
  }
}

// Run backup
backupMongoDB();
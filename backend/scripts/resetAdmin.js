const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const AdminUser = require('../models/AdminUser');

dotenv.config({ path: path.join(__dirname, '../.env') });

async function resetAdmin() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/norukkus';
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB\n');

    // Delete all existing admin accounts
    const result = await AdminUser.deleteMany({});
    console.log(`✅ Deleted ${result.deletedCount} existing admin account(s)\n`);

    // Create fresh default admin
    const defaultAdmin = new AdminUser({
      username: 'admin',
      email: 'admin@norukks.com',
      password: 'admin123'
    });

    await defaultAdmin.save();

    console.log('========================================');
    console.log('✅ Fresh Admin Account Created!');
    console.log('========================================');
    console.log('Email:', defaultAdmin.email);
    console.log('Username:', defaultAdmin.username);
    console.log('Password:', defaultAdmin.password);
    console.log('========================================');
    console.log('⚠️  Please change the password after first login!');
    console.log('========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error resetting admin:', error.message);
    process.exit(1);
  }
}

resetAdmin();

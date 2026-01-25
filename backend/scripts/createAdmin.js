const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const AdminUser = require('../models/AdminUser');
const readline = require('readline');

dotenv.config({ path: path.join(__dirname, '../.env') });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/norukkus', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB\n');

    // Check if admin already exists
    const existingAdmin = await AdminUser.findOne();
    if (existingAdmin) {
      console.log('Admin account already exists!');
      console.log(`Email: ${existingAdmin.email}`);
      console.log(`Username: ${existingAdmin.username}`);
      console.log('\nTo create a new admin, delete the existing one first or use a different email.');
      rl.close();
      process.exit(0);
    }

    console.log('=== Create Admin Account ===\n');

    const username = await question('Enter username: ');
    const email = await question('Enter email: ');
    const password = await question('Enter password: ');

    if (!username || !email || !password) {
      console.log('\nError: All fields are required!');
      rl.close();
      process.exit(1);
    }

    // Check if email or username already exists
    const existing = await AdminUser.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      console.log('\nError: Admin with this email or username already exists!');
      rl.close();
      process.exit(1);
    }

    const admin = new AdminUser({ username, email, password });
    await admin.save();

    console.log('\n✅ Admin account created successfully!');
    console.log(`\nLogin Credentials:`);
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    // console.log(`\nYou can now login at: http://localhost:3000/admin/login`);
    console.log(`\nYou can now login at: ${clientUrl}/admin/login`);
    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('\nError creating admin:', error.message);
    rl.close();
    process.exit(1);
  }
}

createAdmin();

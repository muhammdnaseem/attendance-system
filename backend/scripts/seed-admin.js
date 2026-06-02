/**
 * Seed script: Create first admin user
 * Run from backend folder: node scripts/seed-admin.js
 *
 * Creates admin with:
 *   userName: admin
 *   password: admin123
 *   email: admin@example.com
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  userName: { type: String, required: true, unique: true, trim: true },
  password: { type: String },
  email: { type: String, required: true, lowercase: true, trim: true },
  role: { type: String, default: 'ROLE_ADMIN' }
}, { timestamps: true });

const Admin = mongoose.models.Admin || mongoose.model('Admin', adminSchema);

async function seedAdmin() {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_db';

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const userName = 'admin';
    const password = 'admin123';
    const email = 'admin@example.com';

    const existing = await Admin.findOne({ userName });
    if (existing) {
      console.log('Admin already exists. Updating password to admin123...');
      const hashedPassword = await bcrypt.hash(password, 10);
      existing.password = hashedPassword;
      existing.email = email;
      await existing.save();
      console.log('✅ Admin password updated.');
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      await Admin.create({
        userName,
        password: hashedPassword,
        email,
        role: 'ROLE_ADMIN'
      });
      console.log('✅ Admin created.');
    }

    console.log('');
    console.log('--- Sign in with ---');
    console.log('  URL:      POST http://localhost:5000/login');
    console.log('  Body:     { "userName": "admin", "password": "admin123" }');
    console.log('');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
}

seedAdmin();

/**
 * One-time setup routes (no auth required).
 * POST /setup/first-admin - Create first admin only when no admins exist.
 */
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

// POST /setup/first-admin
// Body: { "userName": "admin", "password": "admin123", "email": "admin@example.com" }
// Only works when there are zero admins in the database.
router.post('/first-admin', async (req, res) => {
  try {
    const count = await Admin.countDocuments();
    if (count > 0) {
      return res.status(400).json({
        message: 'Admins already exist. Use /admin/registration/admin with an existing admin token, or run: node scripts/seed-admin.js'
      });
    }

    const { userName, password, email } = req.body;
    if (!userName || !password) {
      return res.status(400).json({ message: 'userName and password are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({
      userName: userName.trim(),
      password: hashedPassword,
      email: (email || `${userName}@example.com`).trim().toLowerCase(),
      role: 'ROLE_ADMIN'
    });

    res.status(201).json({
      message: 'First admin created successfully. You can now sign in.',
      admin: { userName: admin.userName, email: admin.email, role: admin.role }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This userName already exists.' });
    }
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

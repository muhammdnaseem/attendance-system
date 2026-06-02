const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const { registerStudent, registerLecturer, registerAdmin, getAllStudents } = require('../services/adminService');

// POST /admin/registration/student
router.post('/registration/student', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const result = await registerStudent(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /admin/registration/lecturer
router.post('/registration/lecturer', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const result = await registerLecturer(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /admin/registration/admin
router.post('/registration/admin', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const result = await registerAdmin(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /admin/all/students
router.get('/all/students', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const students = await getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

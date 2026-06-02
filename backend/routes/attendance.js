const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const {
  findAll,
  findAttendanceByStudentIdAndCourseId,
  findAttendancesByCourseId,
  registerCourses,
  addAttendanceLog
} = require('../services/attendanceService');

// GET /attendance/all
router.get('/all', authenticateToken, async (req, res) => {
  try {
    const attendances = await findAll();
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /attendance/findattendancebystudentidandcourseid
router.get('/findattendancebystudentidandcourseid', authenticateToken, async (req, res) => {
  try {
    const { student, course } = req.query;
    const attendance = await findAttendanceByStudentIdAndCourseId(student, course);
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance not found' });
    }
    res.json(attendance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /attendance/addcompleterecord
router.post('/addcompleterecord', authenticateToken, async (req, res) => {
  try {
    const attendance = await addAttendanceLog(req.body);
    res.status(201).json(attendance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /attendance/addlog
router.post('/addlog', authenticateToken, async (req, res) => {
  try {
    const attendance = await addAttendanceLog(req.body);
    res.status(201).json(attendance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

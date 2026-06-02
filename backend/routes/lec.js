/**
 * /lec routes - frontend expects these paths (admin panel, timetables, etc.)
 */
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const {
  getAllLecturers,
  getLecturerById,
  getCoursesByLecturerId
} = require('../services/lecturerService');

// GET /lec/find/all
router.get('/find/all', authenticateToken, async (req, res) => {
  try {
    const lecturers = await getAllLecturers();
    res.json(lecturers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /lec/find/allcourses - must be before /find/:id so "allcourses" is not treated as id
router.get('/find/allcourses', authenticateToken, async (req, res) => {
  try {
    const lecturerId = req.query.lecturerId || req.user?.id;
    if (!lecturerId) {
      return res.status(400).json({ message: 'Lecturer id required' });
    }
    const courses = await getCoursesByLecturerId(lecturerId);
    res.json(courses);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /lec/find/:id
router.get('/find/:id', authenticateToken, async (req, res) => {
  try {
    const lecturer = await getLecturerById(req.params.id);
    res.json(lecturer);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /lec/findallcoursesbylectureid/:id
router.get('/findallcoursesbylectureid/:id', authenticateToken, async (req, res) => {
  try {
    const courses = await getCoursesByLecturerId(req.params.id);
    res.json(courses);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;

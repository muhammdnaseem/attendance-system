const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { getStudentDetails, getCoursesByStudentId, getCourseIdListByStudentId } = require('../services/studentService');

// GET /student/getdetailsfromsession
router.get('/getdetailsfromsession', authenticateToken, async (req, res) => {
  try {
    const details = await getStudentDetails(req.user.id);
    res.json(details);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /student/courses/:id
router.get('/courses/:id', authenticateToken, async (req, res) => {
  try {
    const courses = await getCoursesByStudentId(req.params.id);
    res.json(courses);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;

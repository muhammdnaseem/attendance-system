const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { getLecturerDetails } = require('../services/lecturerService');

// GET /lecturer/getdetailsfromsession
router.get('/getdetailsfromsession', authenticateToken, async (req, res) => {
  try {
    const details = await getLecturerDetails(req.user.id);
    res.json(details);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;

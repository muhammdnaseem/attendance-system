const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const Group = require('../models/Group');

// GET /groups/all
router.get('/all', authenticateToken, async (req, res) => {
  try {
    const groups = await Group.find();
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

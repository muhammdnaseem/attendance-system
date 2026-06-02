const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');

// Placeholder routes - implement based on your notification model
router.get('/find/all', authenticateToken, async (req, res) => {
  res.json([]);
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { authenticateUser } = require('../services/authService');

// POST /login
router.post('/', async (req, res) => {
  try {
    const { userName, password } = req.body;

    if (!userName || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const result = await authenticateUser(userName, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: error.message || 'Authentication failed' });
  }
});

module.exports = router;

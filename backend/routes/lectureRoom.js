const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const LectureRoom = require('../models/LectureRoom');

// GET /lecturerooms/all
router.get('/all', authenticateToken, async (req, res) => {
  try {
    const rooms = await LectureRoom.find();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /lecturerooms/find/:id
router.get('/find/:id', authenticateToken, async (req, res) => {
  try {
    const room = await LectureRoom.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ message: 'Lecture room not found' });
    }
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /lecturerooms/add
router.post('/add', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const room = new LectureRoom(req.body);
    await room.save();
    res.status(201).json(room);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

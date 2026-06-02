const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  findAll,
  findById,
  addSchedule,
  addAllSchedules,
  findByCourse,
  findByLecturer,
  findByStudent,
  findScheduleDetailsByStudent,
  findScheduleDetailsByLecturer,
  updateSchedule,
  deleteSchedule
} = require('../services/scheduleService');

// GET /schedule/find/all
router.get('/find/all', authenticateToken, async (req, res) => {
  try {
    const schedules = await findAll();
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /schedule/find/:id
router.get('/find/:id', authenticateToken, async (req, res) => {
  try {
    const schedule = await findById(req.params.id);
    res.json(schedule);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// POST /schedule/add
router.post('/add', authenticateToken, authorize('ROLE_ADMIN', 'ROLE_LECTURER'), async (req, res) => {
  try {
    const schedule = await addSchedule(req.body);
    res.status(201).json(schedule);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /schedule/add/all
router.post('/add/all', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const schedules = await addAllSchedules(req.body);
    res.status(201).json(schedules);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /schedule/findbycourse/:id
router.get('/findbycourse/:id', authenticateToken, async (req, res) => {
  try {
    const schedules = await findByCourse(req.params.id);
    res.json(schedules);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /schedule/findbylecturer/:id
router.get('/findbylecturer/:id', authenticateToken, async (req, res) => {
  try {
    const schedules = await findByLecturer(req.params.id);
    res.json(schedules);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /schedule/findbystudent/:id
router.get('/findbystudent/:id', authenticateToken, async (req, res) => {
  try {
    const schedules = await findByStudent(req.params.id);
    res.json(schedules);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /schedule/findscheduledetailsbystudent/:id
router.get('/findscheduledetailsbystudent/:id', authenticateToken, authorize('ROLE_STUDENT'), async (req, res) => {
  try {
    const schedules = await findScheduleDetailsByStudent(req.params.id);
    res.json(schedules);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /schedule/findscheduledetailsbylecturer/:id (Admin can view any lecturer's schedule)
router.get('/findscheduledetailsbylecturer/:id', authenticateToken, authorize('ROLE_LECTURER', 'ROLE_ADMIN'), async (req, res) => {
  try {
    const schedules = await findScheduleDetailsByLecturer(req.params.id);
    res.json(schedules);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// PUT /schedule/updatescheduledetails
router.put('/updatescheduledetails', authenticateToken, authorize('ROLE_ADMIN', 'ROLE_LECTURER'), async (req, res) => {
  try {
    const { scheduleId, ...updateData } = req.body;
    const schedule = await updateSchedule(scheduleId, updateData);
    res.json(schedule);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// DELETE /schedule/delete/:id
router.delete('/delete/:id', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const schedule = await deleteSchedule(req.params.id);
    res.json(schedule);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;

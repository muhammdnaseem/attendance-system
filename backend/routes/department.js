const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  findAllDepartments,
  findDepartmentById,
  addDepartment,
  updateDepartment,
  deleteDepartment
} = require('../services/departmentService');

// GET /department/all
router.get('/all', authenticateToken, async (req, res) => {
  try {
    const departments = await findAllDepartments();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /department/find/:id
router.get('/find/:id', authenticateToken, async (req, res) => {
  try {
    const department = await findDepartmentById(req.params.id);
    res.json(department);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// POST /department/add
router.post('/add', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const department = await addDepartment(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /department/update/:id
router.put('/update/:id', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const department = await updateDepartment(req.params.id, req.body);
    res.json(department);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// DELETE /department/delete/:id
router.delete('/delete/:id', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const department = await deleteDepartment(req.params.id);
    res.json(department);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;

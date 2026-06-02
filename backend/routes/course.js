const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
  findBySemesterAndDepartment,
  findCoursesByStudentId,
  findStudentsByCourseId
} = require('../services/courseService');
const Student = require('../models/Student');
const Course = require('../models/Course');

// GET /courses/all
router.get('/all', authenticateToken, async (req, res) => {
  try {
    const courses = await getCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /courses/find/:id
router.get('/find/:id', authenticateToken, async (req, res) => {
  try {
    const course = await getCourseById(req.params.id);
    res.json(course);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// POST /courses/add
router.post('/add', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const course = await addCourse(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /courses/update/:id
router.put('/update/:id', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const course = await updateCourse(req.params.id, req.body);
    res.json(course);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// DELETE /courses/delete/:id
router.delete('/delete/:id', authenticateToken, authorize('ROLE_ADMIN'), async (req, res) => {
  try {
    const course = await deleteCourse(req.params.id);
    res.json(course);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /courses/findbysemesteranddepartment
router.get('/findbysemesteranddepartment', authenticateToken, async (req, res) => {
  try {
    const { semester, department } = req.query;
    const courses = await findBySemesterAndDepartment(parseInt(semester), department);
    res.json(courses);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /courses/findcoursesbystudentid/:id
router.get('/findcoursesbystudentid/:id', authenticateToken, async (req, res) => {
  try {
    const courses = await findCoursesByStudentId(req.params.id);
    res.json(courses);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// GET /courses/findstudentsbycourseid/:id
router.get('/findstudentsbycourseid/:id', authenticateToken, async (req, res) => {
  try {
    const students = await findStudentsByCourseId(req.params.id);
    res.json(students);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// POST /courses/registration/add
router.post('/registration/add', authenticateToken, authorize('ROLE_STUDENT'), async (req, res) => {
  try {
    const { courseIds } = req.body;
    const student = await Student.findById(req.user.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Add courses to student
    courseIds.forEach(courseId => {
      if (!student.courseSet.includes(courseId)) {
        student.courseSet.push(courseId);
      }
    });

    // Add student to courses
    for (const courseId of courseIds) {
      const course = await Course.findById(courseId);
      if (course && !course.studentsIds.includes(student._id.toString())) {
        course.studentsIds.push(student._id.toString());
        await course.save();
      }
    }

    await student.save();
    res.json({ message: 'Courses registered successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

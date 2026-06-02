const Course = require('../models/Course');
const Student = require('../models/Student');

const getCourses = async () => {
  return await Course.find();
};

const getCourseById = async (courseId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }
  return course;
};

const addCourse = async (courseData) => {
  const course = new Course(courseData);
  await course.save();
  return course;
};

const updateCourse = async (courseId, updateData) => {
  const course = await Course.findByIdAndUpdate(
    courseId,
    updateData,
    { new: true, runValidators: true }
  );
  if (!course) {
    throw new Error('Course not found');
  }
  return course;
};

const deleteCourse = async (courseId) => {
  const course = await Course.findByIdAndDelete(courseId);
  if (!course) {
    throw new Error('Course not found');
  }
  return course;
};

const findBySemesterAndDepartment = async (semester, department) => {
  return await Course.find({
    semester,
    departmentName: department
  });
};

const findCoursesByStudentId = async (studentId) => {
  const student = await Student.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }
  return await Course.find({
    _id: { $in: student.courseSet }
  });
};

const findStudentsByCourseId = async (courseId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }
  return await Student.find({
    _id: { $in: course.studentsIds }
  }).select('-password');
};

module.exports = {
  getCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
  findBySemesterAndDepartment,
  findCoursesByStudentId,
  findStudentsByCourseId
};

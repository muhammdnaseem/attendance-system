const Student = require('../models/Student');
const Course = require('../models/Course');
const Attendance = require('../models/Attendance');
const { hashPassword } = require('../utils/password');

const getStudentDetails = async (studentId) => {
  const student = await Student.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }
  return {
    result1: student._id.toString(),
    result2: student.firstName,
    result3: student.regNumber,
    result4: student.lastName
  };
};

const getCoursesByStudentId = async (studentId) => {
  const student = await Student.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }

  const courses = await Course.find({
    _id: { $in: student.courseSet }
  });

  return courses;
};

const getCourseIdListByStudentId = async (studentId) => {
  const student = await Student.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }
  return student.courseSet;
};

module.exports = {
  getStudentDetails,
  getCoursesByStudentId,
  getCourseIdListByStudentId
};

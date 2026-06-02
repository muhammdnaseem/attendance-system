const Attendance = require('../models/Attendance');
const Course = require('../models/Course');
const Student = require('../models/Student');

const findAll = async () => {
  return await Attendance.find();
};

const findAttendanceByStudentIdAndCourseId = async (studentId, courseId) => {
  const attendance = await Attendance.findOne({
    studentId,
    courseId
  });
  return attendance;
};

const findAttendancesByCourseId = async (courseId) => {
  return await Attendance.find({ courseId });
};

const registerCourses = async (courseRegModel) => {
  const { studentId, courseIds } = courseRegModel;
  
  const student = await Student.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }

  // Create attendance records for each course
  for (const courseId of courseIds) {
    const existingAttendance = await Attendance.findOne({ studentId, courseId });
    if (!existingAttendance) {
      const attendance = new Attendance({
        studentId,
        courseId
      });
      attendance.initialize();
      await attendance.save();
    }

    // Add course to student's courseSet
    if (!student.courseSet.includes(courseId)) {
      student.courseSet.push(courseId);
    }

    // Add student to course's studentsIds
    const course = await Course.findById(courseId);
    if (course && !course.studentsIds.includes(studentId)) {
      course.studentsIds.push(studentId);
      await course.save();
    }
  }

  await student.save();
  return 'Courses registered successfully';
};

const addAttendanceLog = async (logData) => {
  const { studentId, courseId, attendanceItem } = logData;
  
  let attendance = await Attendance.findOne({ studentId, courseId });
  if (!attendance) {
    attendance = new Attendance({ studentId, courseId });
    attendance.initialize();
  }

  attendance.addAttendanceItem(attendanceItem);
  await attendance.save();
  return attendance;
};

module.exports = {
  findAll,
  findAttendanceByStudentIdAndCourseId,
  findAttendancesByCourseId,
  registerCourses,
  addAttendanceLog
};

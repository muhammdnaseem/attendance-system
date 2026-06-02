const Lecturer = require('../models/Lecturer');
const Course = require('../models/Course');

const getLecturerDetails = async (lecturerId) => {
  const lecturer = await Lecturer.findById(lecturerId);
  if (!lecturer) {
    throw new Error('Lecturer not found');
  }
  return {
    result1: lecturer._id.toString(),
    result2: lecturer.firstName,
    result3: lecturer.lastName
  };
};

const getAllLecturers = async () => {
  return await Lecturer.find().select('-password');
};

const getLecturerById = async (lecturerId) => {
  const lecturer = await Lecturer.findById(lecturerId).select('-password');
  if (!lecturer) {
    throw new Error('Lecturer not found');
  }
  return lecturer;
};

const getCoursesByLecturerId = async (lecturerId) => {
  return await Course.find({ lecturerIds: lecturerId });
};

module.exports = {
  getLecturerDetails,
  getAllLecturers,
  getLecturerById,
  getCoursesByLecturerId
};

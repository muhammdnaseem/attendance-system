const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  date: Date,
  time: String,
  deviceId: String
}, { _id: false });

const lectureRoomRefSchema = new mongoose.Schema({
  roomId: String
}, { _id: false });

const courseSchema = new mongoose.Schema({
  courseNumber: {
    type: String,
    required: [true, 'Course Number cannot be Null'],
    trim: true
  },
  courseName: {
    type: String,
    required: [true, 'Course Name cannot be Null'],
    trim: true
  },
  semester: {
    type: Number,
    required: [true, 'Semester cannot be Null'],
    min: [1, 'Minimum value of semester is 1'],
    max: [8, 'Maximum value of Semester is 8']
  },
  departmentName: {
    type: String,
    required: [true, 'Department Name cannot be Null'],
    trim: true
  },
  days: {
    type: Number,
    required: [true, 'days cannot be Null'],
    min: [1, 'Minimum value of Days is 1']
  },
  courseLog: {
    type: [logSchema],
    default: []
  },
  lectureRoomIDs: {
    type: [lectureRoomRefSchema],
    default: []
  },
  studentsIds: {
    type: [String],
    default: []
  },
  lecturerIds: {
    type: [String],
    default: []
  },
  scheduleIds: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);

const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  courseId: {
    type: String,
    required: [true, 'course ID cannot be Null']
  },
  courseNumber: {
    type: String,
    trim: true
  },
  lecturerId: {
    type: String,
    required: [true, 'Lecturer ID cannot be null']
  },
  roomId: {
    type: String,
    required: [true, 'Lecture Room ID cannot be Null']
  },
  roomName: {
    type: String,
    trim: true
  },
  dayOfWeek: {
    type: String,
    enum: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
    required: true
  },
  startTime: {
    type: String,
    required: [true, 'Start Time cannot be Null'],
    match: [/^\d{2}:\d{2}$/, 'startTime is not in Correct Format']
  },
  endTime: {
    type: String,
    required: [true, 'End Time cannot be Null'],
    match: [/^\d{2}:\d{2}$/, 'endTime is not in Correct Format']
  },
  labOrLecture: {
    type: Number,
    required: [true, 'Lab or Lecture cannot be Null'],
    min: 0,
    max: 1 // 0 = lecture, 1 = lab
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Schedule', scheduleSchema);

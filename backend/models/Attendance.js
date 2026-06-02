const mongoose = require('mongoose');

const attendanceItemSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Attendance Log date cannot be null']
  },
  time: {
    type: String,
    required: [true, 'Attendance Log time cannot be null']
  },
  lab_or_lecture: {
    type: Number,
    required: [true, 'Lab or Lecture field cannot be null'],
    enum: [0, 1] // 0 = lecture, 1 = lab
  },
  present: {
    type: Boolean,
    required: [true, 'present field cannot be null'],
    default: false
  }
}, { _id: false });

const attendanceSchema = new mongoose.Schema({
  courseId: {
    type: String,
    required: true
  },
  studentId: {
    type: String,
    required: true
  },
  countLectureDays: {
    type: Number,
    default: 0
  },
  countLabDays: {
    type: Number,
    default: 0
  },
  presentLabDays: {
    type: Number,
    default: 0
  },
  presentLectureDays: {
    type: Number,
    default: 0
  },
  labPercentage: {
    type: Number,
    default: 100
  },
  lecturePercentage: {
    type: Number,
    default: 100
  },
  attendanceItemList: {
    type: [attendanceItemSchema],
    default: []
  }
}, {
  timestamps: true
});

// Initialize attendance record
attendanceSchema.methods.initialize = function() {
  this.countLabDays = 0;
  this.countLectureDays = 0;
  this.attendanceItemList = [];
  this.presentLabDays = 0;
  this.presentLectureDays = 0;
  this.labPercentage = 100;
  this.lecturePercentage = 100;
};

// Calculate percentages before saving
attendanceSchema.methods.calculatePercentages = function() {
  if (this.countLabDays > 0) {
    this.labPercentage = (this.presentLabDays / this.countLabDays) * 100;
  }
  if (this.countLectureDays > 0) {
    this.lecturePercentage = (this.presentLectureDays / this.countLectureDays) * 100;
  }
};

attendanceSchema.methods.addAttendanceItem = function(attendanceItem) {
  if (attendanceItem.lab_or_lecture === 1) { // lab
    this.countLabDays++;
    if (attendanceItem.present) {
      this.presentLabDays++;
    }
  } else { // lecture
    this.countLectureDays++;
    if (attendanceItem.present) {
      this.presentLectureDays++;
    }
  }
  this.attendanceItemList.push(attendanceItem);
  this.calculatePercentages();
};

module.exports = mongoose.model('Attendance', attendanceSchema);

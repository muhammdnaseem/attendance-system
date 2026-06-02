const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First Name is mandatory'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last Name is mandatory'],
    trim: true
  },
  userName: {
    type: String,
    trim: true
  },
  department: {
    type: String,
    required: [true, 'Department is mandatory'],
    trim: true
  },
  role: {
    type: String,
    default: 'ROLE_STUDENT'
  },
  password: {
    type: String
  },
  regNumber: {
    type: String,
    required: [true, 'Registration Number is mandatory'],
    unique: true,
    trim: true
  },
  semester: {
    type: Number,
    required: [true, 'Semester is mandatory'],
    min: [1, 'Minimum value of semester is 1'],
    max: [8, 'Maximum value of semester is 8']
  },
  year: {
    type: String,
    required: [true, 'Year is mandatory']
  },
  email: {
    type: String,
    required: [true, 'Email is mandatory'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Email should be valid']
  },
  courseSet: {
    type: [String],
    default: []
  },
  groupSet: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

// Set userName to regNumber if not provided
studentSchema.pre('save', function(next) {
  if (!this.userName) {
    this.userName = this.regNumber;
  }
  next();
});

module.exports = mongoose.model('Student', studentSchema);

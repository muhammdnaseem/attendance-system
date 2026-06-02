const mongoose = require('mongoose');

const lecturerSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, 'User Name is mandatory'],
    unique: true,
    trim: true
  },
  password: {
    type: String
  },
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
  role: {
    type: String,
    default: 'ROLE_LECTURER'
  },
  email: {
    type: String,
    required: [true, 'Email is mandatory'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Email should be valid']
  },
  department: {
    type: String,
    required: [true, 'Department is mandatory'],
    trim: true
  },
  courseIds: {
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

module.exports = mongoose.model('Lecturer', lecturerSchema);

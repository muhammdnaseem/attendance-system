const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, 'User Name is mandatory'],
    unique: true,
    trim: true
  },
  password: {
    type: String
  },
  email: {
    type: String,
    required: [true, 'Email is mandatory'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Email should be valid']
  },
  role: {
    type: String,
    default: 'ROLE_ADMIN'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Admin', adminSchema);

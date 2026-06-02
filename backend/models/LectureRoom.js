const mongoose = require('mongoose');

const lectureRoomSchema = new mongoose.Schema({
  roomName: {
    type: String,
    required: true,
    trim: true
  },
  deviceId: {
    type: String,
    trim: true
  },
  capacity: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('LectureRoom', lectureRoomSchema);

/**
 * Seed script: Create default lecture rooms if none exist
 * Run from backend folder: node scripts/seed-lecture-rooms.js
 *
 * Creates rooms: Main Hall, Lab A, Lab B, Room 101, Room 102
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const LectureRoom = require('../models/LectureRoom');

const DEFAULT_ROOMS = [
  { roomName: 'Main Hall', capacity: 100 },
  { roomName: 'Lab A', capacity: 30 },
  { roomName: 'Lab B', capacity: 30 },
  { roomName: 'Room 101', capacity: 50 },
  { roomName: 'Room 102', capacity: 50 },
];

async function seedLectureRooms() {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_db';

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const count = await LectureRoom.countDocuments();
    if (count > 0) {
      console.log(`Lecture rooms already exist (${count}). Skipping seed.`);
    } else {
      await LectureRoom.insertMany(DEFAULT_ROOMS);
      console.log('✅ Created', DEFAULT_ROOMS.length, 'lecture rooms:', DEFAULT_ROOMS.map(r => r.roomName).join(', '));
    }
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
}

seedLectureRooms();

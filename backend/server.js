const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection (Mongoose 8+ — legacy parser options removed)
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_db';

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  });

// Routes
app.use('/setup', require('./routes/setup'));
app.use('/login', require('./routes/auth'));
app.use('/student', require('./routes/student'));
app.use('/lecturer', require('./routes/lecturer'));
app.use('/lec', require('./routes/lec'));
app.use('/admin', require('./routes/admin'));
app.use('/courses', require('./routes/course'));
app.use('/attendance', require('./routes/attendance'));
app.use('/schedule', require('./routes/schedule'));
app.use('/department', require('./routes/department'));
app.use('/lecturerooms', require('./routes/lectureRoom'));
app.use('/groups', require('./routes/group'));
app.use('/notification', require('./routes/notification'));
app.use('/hardware', require('./routes/hardware'));
app.use('/pushnotification', require('./routes/pushNotification'));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Attendance System API',
    status: 'running',
    version: '1.0.0',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {},
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Default 5000 — port 8080 is often used by Windows services on Win10/11
const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API Base URL: http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `❌ Port ${PORT} is already in use. Change PORT in backend/.env or stop the process using that port.`
    );
    process.exit(1);
  }
  console.error('❌ Server failed to start:', err.message);
  process.exit(1);
});

module.exports = app;

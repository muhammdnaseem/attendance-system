# Backend Setup Guide - Node.js

Complete guide for setting up and running the Node.js backend.

## Quick Start

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Run in development mode
npm run dev
```

That's it! The backend will start on `http://localhost:8080`

## Project Structure

```
backend/
├── models/              # Mongoose schemas (database models)
│   ├── Student.js
│   ├── Lecturer.js
│   ├── Admin.js
│   ├── Course.js
│   ├── Attendance.js
│   ├── Schedule.js
│   ├── Department.js
│   ├── LectureRoom.js
│   └── Group.js
│
├── routes/              # Express routes (API endpoints)
│   ├── auth.js         # /login
│   ├── student.js      # /student/*
│   ├── lecturer.js     # /lecturer/*
│   ├── admin.js         # /admin/*
│   ├── course.js       # /courses/*
│   ├── attendance.js   # /attendance/*
│   ├── schedule.js     # /schedule/*
│   ├── department.js   # /department/*
│   ├── lectureRoom.js  # /lecturerooms/*
│   ├── group.js        # /groups/*
│   ├── notification.js # /notification/*
│   ├── hardware.js     # /hardware/*
│   └── pushNotification.js # /pushnotification/*
│
├── services/           # Business logic layer
│   ├── authService.js
│   ├── studentService.js
│   ├── lecturerService.js
│   ├── adminService.js
│   ├── courseService.js
│   ├── attendanceService.js
│   ├── scheduleService.js
│   └── departmentService.js
│
├── middleware/         # Express middleware
│   └── auth.js         # JWT authentication & authorization
│
├── utils/              # Utility functions
│   ├── jwt.js          # JWT token generation
│   └── password.js     # Password hashing (bcrypt)
│
├── server.js           # Main entry point
├── package.json        # Dependencies & scripts
├── .env               # Environment variables
└── README.md          # Backend documentation
```

## Architecture Flow

### Request Flow
```
Client Request
    ↓
Express Server (server.js)
    ↓
Route Handler (routes/*.js)
    ↓
Authentication Middleware (middleware/auth.js)
    ↓
Service Layer (services/*.js)
    ↓
Database Model (models/*.js)
    ↓
MongoDB
```

### Authentication Flow
```
1. POST /login
   ↓
2. authService.authenticateUser()
   ↓
3. Verify credentials (Student/Lecturer/Admin)
   ↓
4. Generate JWT token
   ↓
5. Return token + role
```

### Protected Route Flow
```
1. Request with Authorization header
   ↓
2. authenticateToken middleware
   ↓
3. Verify JWT token
   ↓
4. Load user from database
   ↓
5. Attach user to req.user
   ↓
6. authorize middleware (if role required)
   ↓
7. Route handler
```

## Key Components

### Models (Mongoose Schemas)
- Define database structure
- Validation rules
- Methods for business logic
- Located in `models/` directory

### Routes (Controllers)
- Define API endpoints
- Handle HTTP requests/responses
- Call services for business logic
- Located in `routes/` directory

### Services (Business Logic)
- Contains all business logic
- Database operations
- Data transformations
- Located in `services/` directory

### Middleware
- `authenticateToken`: Verifies JWT tokens
- `authorize`: Checks user roles
- Located in `middleware/` directory

## Environment Variables

Create/update `backend/.env`:

```env
# Server
PORT=8080
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/attendance_db

# JWT
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=24h
```

## API Endpoints Overview

### Public Endpoints
- `POST /login` - Authentication

### Protected Endpoints (Require JWT Token)
All other endpoints require `Authorization: Bearer <token>` header.

### Role-Based Endpoints
- **Student**: Can access student-specific endpoints
- **Lecturer**: Can access lecturer-specific endpoints
- **Admin**: Can access all endpoints including admin operations

## Development Commands

```bash
# Install dependencies
npm install

# Run in development mode (with auto-reload)
npm run dev

# Run in production mode
npm start

# Check Node.js version
node -v

# Check npm version
npm -v
```

## Testing the Backend

### 1. Health Check
```bash
curl http://localhost:8080/
```

Expected response:
```json
{
  "message": "Attendance System API",
  "status": "running",
  "version": "1.0.0"
}
```

### 2. Test Login
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{"userName":"admin","password":"password"}'
```

### 3. Test Protected Endpoint
```bash
# First, get token from login
TOKEN="your-jwt-token-here"

# Then use it in Authorization header
curl http://localhost:8080/department/all \
  -H "Authorization: Bearer $TOKEN"
```

## Common Issues

### MongoDB Connection Error
**Error**: `MongoServerError: connect ECONNREFUSED`
**Solution**: 
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For MongoDB Atlas, use connection string format: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

### Port Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::8080`
**Solution**:
- Stop other process using port 8080
- Or change `PORT` in `.env`

### Module Not Found
**Error**: `Cannot find module 'express'`
**Solution**: Run `npm install` in backend directory

### JWT Token Invalid
**Error**: `Invalid token`
**Solution**:
- Ensure token is in format: `Bearer <token>`
- Check token hasn't expired
- Verify `JWT_SECRET` matches

## Database Collections

The backend uses these MongoDB collections:
- `students` - Student records
- `lecturers` - Lecturer records
- `admins` - Admin records
- `courses` - Course records
- `attendances` - Attendance records
- `schedules` - Schedule/timetable records
- `departments` - Department records
- `lecturerooms` - Lecture room records
- `groups` - Group records

## Next Steps

1. ✅ Backend is running
2. Start frontend: `cd website && npm start`
3. Test integration: See `API_VERIFICATION_GUIDE.md`
4. Create admin account: Use `/admin/registration/admin` endpoint
5. Start using the application!

## Additional Resources

- `backend/README.md` - Detailed backend documentation
- `QUICK_START.md` - Quick setup guide
- `API_VERIFICATION_GUIDE.md` - API testing guide
- `MIGRATION_GUIDE.md` - Java to Node.js migration guide

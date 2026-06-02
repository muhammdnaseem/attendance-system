# Attendance System Backend (Node.js)

Node.js/Express backend for the Attendance System application.

## Prerequisites

- Node.js 14+ and npm
- MongoDB (local or MongoDB Atlas)

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update MongoDB connection string if needed
   - Update `JWT_SECRET` for production

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:8080`

## Project Structure

```
backend/
├── models/          # Mongoose schemas
├── routes/          # Express routes/controllers
├── services/        # Business logic
├── middleware/      # Authentication & authorization
├── utils/           # Utility functions
├── server.js        # Main entry point
├── package.json     # Dependencies
└── .env            # Environment variables
```

## API Endpoints

### Authentication
- `POST /login` - Login and get JWT token

### Student Routes
- `GET /student/getdetailsfromsession` - Get logged-in student details

### Lecturer Routes
- `GET /lecturer/getdetailsfromsession` - Get logged-in lecturer details

### Admin Routes
- `POST /admin/registration/student` - Register new student
- `POST /admin/registration/lecturer` - Register new lecturer
- `POST /admin/registration/admin` - Register new admin
- `GET /admin/all/students` - Get all students

### Course Routes
- `GET /courses/all` - Get all courses
- `GET /courses/find/:id` - Get course by ID
- `POST /courses/add` - Add new course (Admin only)
- `PUT /courses/update/:id` - Update course (Admin only)
- `DELETE /courses/delete/:id` - Delete course (Admin only)
- `GET /courses/findbysemesteranddepartment` - Find by semester & department
- `GET /courses/findcoursesbystudentid/:id` - Get courses for student
- `GET /courses/findstudentsbycourseid/:id` - Get students in course
- `POST /courses/registration/add` - Register for courses (Student)

### Attendance Routes
- `GET /attendance/all` - Get all attendance records
- `GET /attendance/findattendancebystudentidandcourseid` - Get attendance by student & course
- `POST /attendance/addlog` - Add attendance log
- `POST /attendance/addcompleterecord` - Add complete attendance record

### Schedule Routes
- `GET /schedule/find/all` - Get all schedules
- `POST /schedule/add` - Add schedule (Admin/Lecturer)
- `GET /schedule/findbycourse/:id` - Get schedules for course
- `GET /schedule/findbylecturer/:id` - Get schedules for lecturer
- `GET /schedule/findbystudent/:id` - Get schedules for student

### Department Routes
- `GET /department/all` - Get all departments
- `GET /department/find/:id` - Get department by ID
- `POST /department/add` - Add department (Admin only)
- `PUT /department/update/:id` - Update department (Admin only)
- `DELETE /department/delete/:id` - Delete department (Admin only)

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Environment Variables

```env
PORT=8080
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=24h
```

## Database Models

- Student
- Lecturer
- Admin
- Course
- Attendance
- Schedule
- Department
- LectureRoom
- Group

## Development

The backend uses:
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables

## Testing

Test endpoints using:
- Postman
- cURL
- Browser (for GET requests)

Example login:
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{"userName":"admin","password":"password"}'
```

## Notes

- Passwords are automatically generated for new users
- JWT tokens expire after 24 hours (configurable)
- All timestamps are automatically managed by Mongoose
- CORS is enabled for all origins (configure in production)

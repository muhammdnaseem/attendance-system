# Automated Timetable and Attendance System - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Setup Instructions](#setup-instructions)
6. [Running the Project](#running-the-project)
7. [API Documentation](#api-documentation)
8. [Frontend-Backend Integration](#frontend-backend-integration)
9. [User Flows](#user-flows)
10. [Verification Guide](#verification-guide)
11. [Troubleshooting](#troubleshooting)

---

## Project Overview

This is a comprehensive **Automated Timetable and Attendance System** designed for educational institutions. The system automates attendance marking using fingerprint and RFID technology, manages timetables, and sends lecture reminders via push notifications.

### Key Features
- **Automated Attendance Marking**: Using fingerprint scanners and RFID tokens
- **Timetable Management**: Complete CRUD operations for schedules
- **Lecture Reminders**: Automated push notifications before lectures
- **Multi-User Roles**: Admin, Lecturer, and Student dashboards
- **Course Registration**: Students can register for courses
- **Group Management**: Organize students and lecturers into groups
- **Attendance Analytics**: View and analyze attendance records

---

## System Architecture

### High-Level Architecture

```
┌─────────────────┐
│   Frontend      │
│   (React App)   │
└────────┬────────┘
         │ HTTP/REST API
         │
┌────────▼────────┐
│   Backend API   │
│  (Spring Boot)  │
└────────┬────────┘
         │
    ┌────┴────┐
    │        │
┌───▼───┐ ┌──▼────┐
│MongoDB│ │Hardware│
│Database│ │Devices │
└───────┘ └────────┘
```

### Component Flow

1. **User Authentication Flow**
   - User logs in via frontend
   - Frontend sends credentials to `/login` endpoint
   - Backend validates and returns JWT token
   - Frontend stores token and redirects based on role

2. **Attendance Marking Flow**
   - Hardware device captures fingerprint/RFID
   - Device sends attendance data to backend
   - Backend validates and stores attendance record
   - Frontend displays updated attendance

3. **Timetable Management Flow**
   - Admin/Lecturer creates schedule via frontend
   - Frontend sends schedule data to backend
   - Backend stores schedule in database
   - System generates notifications for upcoming lectures

---

## Technology Stack

### Backend
- **Framework**: Spring Boot 2.3.5
- **Language**: Java 8
- **Database**: MongoDB
- **Security**: Spring Security with JWT
- **Build Tool**: Maven
- **Additional**: Spring Mail, OneSignal Push Notifications

### Frontend
- **Framework**: React 17.0.1
- **UI Library**: Material-UI (@material-ui/core)
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **State Management**: React Hooks & Component State
- **Build Tool**: Create React App

---

## Project Structure

```
Attendance system/
├── API/                          # Backend (Spring Boot)
│   ├── src/main/java/Group10/example/API/
│   │   ├── Controller/          # REST Controllers
│   │   │   ├── AttendanceController.java
│   │   │   ├── CourseController.java
│   │   │   ├── ScheduleController.java
│   │   │   ├── DepartmentController.java
│   │   │   ├── JwtAuthenticationController.java
│   │   │   ├── UsersController.java
│   │   │   ├── LecturerController.java
│   │   │   ├── AdminController.java
│   │   │   ├── GroupController.java
│   │   │   ├── LectureRoomController.java
│   │   │   ├── DeviceController.java
│   │   │   ├── NotificationController.java
│   │   │   └── OneSignalPushNotificationController.java
│   │   ├── Model/               # Data Models
│   │   ├── Repository/           # MongoDB Repositories
│   │   ├── Service/              # Business Logic
│   │   ├── Configurations/      # Security & Config
│   │   └── Util/                 # Utilities (JWT)
│   └── pom.xml                   # Maven Dependencies
│
├── website/                      # Frontend (React)
│   ├── src/
│   │   ├── components/          # Reusable Components
│   │   ├── pages/               # Page Components
│   │   ├── services/            # API Services
│   │   ├── css/                 # Stylesheets
│   │   ├── App.js               # Main App Component
│   │   └── index.js             # Entry Point
│   ├── public/                  # Static Files
│   └── package.json             # NPM Dependencies
│
└── docs/                        # Documentation Website
```

---

## Setup Instructions

### Prerequisites

**Backend Requirements:**
- Java JDK 8 or higher
- Maven 3.6+
- MongoDB (local or cloud instance)
- IDE (IntelliJ IDEA, Eclipse, or VS Code)

**Frontend Requirements:**
- Node.js 14+ and npm
- Modern web browser

### Backend Setup

1. **Install MongoDB**
   ```bash
   # Windows: Download from https://www.mongodb.com/try/download/community
   # Or use MongoDB Atlas (cloud)
   ```

2. **Configure MongoDB Connection**
   - Create `application.properties` in `API/src/main/resources/`
   - Add MongoDB connection string:
   ```properties
   spring.data.mongodb.uri=mongodb://localhost:27017/attendance_db
   # Or for MongoDB Atlas:
   # spring.data.mongodb.uri=mongodb+srv://username:password@cluster.mongodb.net/attendance_db
   ```

3. **Configure Email Service** (for password emails)
   ```properties
   spring.mail.host=smtp.gmail.com
   spring.mail.port=587
   spring.mail.username=your-email@gmail.com
   spring.mail.password=your-app-password
   spring.mail.properties.mail.smtp.auth=true
   spring.mail.properties.mail.smtp.starttls.enable=true
   ```

4. **Configure OneSignal** (for push notifications)
   - Update `PushNotificationOptions.java` with your OneSignal App ID and API Key

5. **Build and Run Backend**
   ```bash
   cd API
   mvn clean install
   mvn spring-boot:run
   ```
   Backend will run on: `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd website
   npm install
   ```

2. **Configure API Base URL**
   - Create `.env` file in `website/` directory:
   ```env
   REACT_APP_API_BASE_URL=http://localhost:8080
   ```
   - For production, use your deployed backend URL

3. **Run Frontend**
   ```bash
   npm start
   ```
   Frontend will run on: `http://localhost:3000`

---

## Running the Project

### Development Mode

**Terminal 1 - Backend:**
```bash
cd "c:\Users\Luxury\OneDrive\Documents\ihsan ullah\Automated Timetable and Attendance System (1)\Attendance system\API"
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd "c:\Users\Luxury\OneDrive\Documents\ihsan ullah\Automated Timetable and Attendance System (1)\Attendance system\website"
npm start
```

### Production Build

**Backend:**
```bash
cd API
mvn clean package
java -jar target/embeded-systems.jar
```

**Frontend:**
```bash
cd website
npm run build
# Serve the build folder using a web server like nginx or serve
```

---

## API Documentation

### Base URL
- **Development**: `http://localhost:8080`
- **Production**: `https://efac-attendance.herokuapp.com` (or your deployed URL)

### Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

### 1. Authentication Endpoints

#### POST `/login`
**Description**: Authenticate user and get JWT token

**Request Body:**
```json
{
  "userName": "E16242",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "ROLE_STUDENT"
}
```

**Roles**: `ROLE_STUDENT`, `ROLE_LECTURER`, `ROLE_ADMIN`

---

### 2. User Management Endpoints

#### GET `/student/getdetailsfromsession`
**Description**: Get logged-in student details
**Auth**: Required (Student role)

**Response:**
```json
{
  "result1": "student_id",
  "result2": "First Name",
  "result3": "Registration Number",
  "result4": "Last Name"
}
```

#### GET `/lecturer/getdetailsfromsession`
**Description**: Get logged-in lecturer details
**Auth**: Required (Lecturer role)

**Response:**
```json
{
  "result1": "lecturer_id",
  "result2": "First Name",
  "result3": "Last Name"
}
```

#### POST `/admin/registration/student`
**Description**: Register a new student
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@eng.pdn.ac.lk",
  "department": "department_id",
  "semester": 1,
  "regNumber": "E/16/242",
  "year": 2020
}
```

**Response:**
```json
{
  "Student": {
    "studentID": "id",
    "firstName": "John",
    "lastName": "Doe",
    "userName": "E/16/242",
    "email": "john.doe@eng.pdn.ac.lk",
    ...
  }
}
```

#### POST `/admin/registration/lecturer`
**Description**: Register a new lecturer
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "firstName": "Dr. Jane",
  "lastName": "Smith",
  "email": "jane.smith@eng.pdn.ac.lk",
  "userName": "jane.smith"
}
```

#### POST `/admin/registration/admin`
**Description**: Register a new admin
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@eng.pdn.ac.lk",
  "userName": "admin"
}
```

---

### 3. Course Endpoints

#### GET `/courses/all`
**Description**: Get all courses
**Auth**: Required

**Response:**
```json
[
  {
    "courseID": "course_id",
    "courseNumber": "CO321",
    "courseName": "Database Systems",
    "semester": 1,
    "department": "department_id",
    ...
  }
]
```

#### POST `/courses/add`
**Description**: Add a new course
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "courseNumber": "CO321",
  "courseName": "Database Systems",
  "semester": 1,
  "department": "department_id"
}
```

#### GET `/courses/find/{id}`
**Description**: Get course by ID
**Auth**: Required

#### GET `/courses/findbysemesteranddepartment?semester=1&department=dept_id`
**Description**: Find courses by semester and department
**Auth**: Required

#### PUT `/courses/update/{id}`
**Description**: Update course
**Auth**: Required (Admin role)

#### DELETE `/courses/delete/{id}`
**Description**: Delete course
**Auth**: Required (Admin role)

---

### 4. Attendance Endpoints

#### GET `/attendance/all`
**Description**: Get all attendance records
**Auth**: Required

**Response:**
```json
[
  {
    "attendanceID": "id",
    "studentID": "student_id",
    "courseID": "course_id",
    "attendanceItems": [...],
    ...
  }
]
```

#### GET `/courses/findcoursesbystudentid/{id}`
**Description**: Get all courses for a student
**Auth**: Required

**Response:**
```json
[
  {
    "courseID": "course_id",
    "courseName": "Database Systems",
    ...
  }
]
```

#### GET `/courses/findstudentsbycourseid/{id}`
**Description**: Get all students in a course
**Auth**: Required

#### GET `/courses/findattendancesbycourseid/{id}`
**Description**: Get attendance records for a course
**Auth**: Required

#### GET `/attendance/findattendancebystudentidandcourseid?course=course_id&student=student_id`
**Description**: Get attendance for specific student and course
**Auth**: Required

**Response:**
```json
{
  "attendanceID": "id",
  "studentID": "student_id",
  "courseID": "course_id",
  "attendanceItems": [
    {
      "date": "2024-01-15",
      "time": "08:00",
      "status": "PRESENT",
      ...
    }
  ],
  ...
}
```

#### POST `/courses/registration/add`
**Description**: Register student for courses
**Auth**: Required (Student role)

**Request Body:**
```json
{
  "studentID": "student_id",
  "courseIds": ["course_id1", "course_id2"]
}
```

#### POST `/attendance/addlog?course=course_id&student=student_id`
**Description**: Add single attendance log (from hardware device)
**Auth**: Required

**Request Body:**
```json
{
  "date": "2024-01-15",
  "time": "08:00",
  "status": "PRESENT"
}
```

#### POST `/attendance/addcompleterecord`
**Description**: Add complete attendance record for a class
**Auth**: Required

**Request Body:**
```json
{
  "courseID": "course_id",
  "attendanceLogs": [
    {
      "studentID": "student_id",
      "attendanceItem": {
        "date": "2024-01-15",
        "time": "08:00",
        "status": "PRESENT"
      }
    }
  ]
}
```

---

### 5. Schedule/Timetable Endpoints

#### GET `/schedule/find/all`
**Description**: Get all schedules
**Auth**: Required

#### POST `/schedule/add`
**Description**: Add a schedule item
**Auth**: Required (Admin/Lecturer role)

**Request Body:**
```json
{
  "courseID": "course_id",
  "lecturerID": "lecturer_id",
  "roomID": "room_id",
  "dayOfWeek": "MONDAY",
  "startTime": "08:00",
  "endTime": "10:00",
  "labOrLecture": "LECTURE"
}
```

#### POST `/schedule/add/all`
**Description**: Add multiple schedule items
**Auth**: Required (Admin role)

**Request Body:**
```json
[
  {
    "courseID": "course_id",
    "lecturerID": "lecturer_id",
    "dayOfWeek": "MONDAY",
    "startTime": "08:00",
    "endTime": "10:00",
    ...
  },
  ...
]
```

#### GET `/schedule/findbycourse/{id}`
**Description**: Get schedules for a course
**Auth**: Required

#### GET `/schedule/findbylecturer/{id}`
**Description**: Get schedules for a lecturer
**Auth**: Required

#### GET `/schedule/findbystudent/{id}`
**Description**: Get schedules for a student
**Auth**: Required

#### GET `/schedule/findscheduledetailsbystudent/{id}`
**Description**: Get detailed schedule for student (formatted for timetable view)
**Auth**: Required (Student role)

**Response:**
```json
{
  "MONDAY": [
    [
      ["08:00", "10:00", "Course Name", "Room", "LECTURE"]
    ]
  ],
  "TUESDAY": [...],
  ...
}
```

#### GET `/schedule/findscheduledetailsbylecturer/{id}`
**Description**: Get detailed schedule for lecturer
**Auth**: Required (Lecturer role)

#### PUT `/schedule/updatescheduledetails`
**Description**: Update schedule details
**Auth**: Required (Admin/Lecturer role)

**Request Body:**
```json
{
  "scheduleId": "schedule_id",
  "courseId": "course_id",
  "roomId": "room_id",
  "labOrLecture": "LECTURE"
}
```

#### DELETE `/schedule/delete/{id}`
**Description**: Delete a schedule
**Auth**: Required (Admin role)

---

### 6. Department Endpoints

#### GET `/department/all`
**Description**: Get all departments
**Auth**: Required

#### POST `/department/add`
**Description**: Add a department
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "departmentName": "Computer Engineering",
  "departmentCode": "CE"
}
```

#### GET `/department/find/{id}`
**Description**: Get department by ID
**Auth**: Required

#### PUT `/department/update/{id}`
**Description**: Update department
**Auth**: Required (Admin role)

#### DELETE `/department/delete/{id}`
**Description**: Delete department
**Auth**: Required (Admin role)

---

### 7. Lecture Room Endpoints

#### GET `/lecturerooms/all`
**Description**: Get all lecture rooms
**Auth**: Required

**Response:**
```json
[
  {
    "roomID": "room_id",
    "roomName": "E302",
    "capacity": 50,
    "deviceID": 1,
    ...
  }
]
```

#### POST `/lecturerooms/add`
**Description**: Add a lecture room
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "roomName": "E302",
  "capacity": 50,
  "deviceID": 1
}
```

#### GET `/lecturerooms/find/{id}`
**Description**: Get lecture room by ID
**Auth**: Required

#### GET `/lecturerooms/findbydevice/{id}`
**Description**: Find room by device ID
**Auth**: Required

#### PUT `/lecturerooms/update/{id}`
**Description**: Update lecture room
**Auth**: Required (Admin role)

#### DELETE `/lecturerooms/delete/{id}`
**Description**: Delete lecture room
**Auth**: Required (Admin role)

---

### 8. Group Management Endpoints

#### POST `/groups/create`
**Description**: Create a new group
**Auth**: Required (Lecturer/Admin role)

**Request Body:**
```json
{
  "groupName": "E/20"
}
```

#### GET `/groups/all`
**Description**: Get all group names
**Auth**: Required

#### POST `/groups/add/students`
**Description**: Add students to a group
**Auth**: Required (Lecturer/Admin role)

**Request Body:**
```json
{
  "groupId": "group_id",
  "idList": ["student_id1", "student_id2"]
}
```

#### POST `/groups/add/lecturers`
**Description**: Add lecturers to a group
**Auth**: Required (Admin role)

#### POST `/groups/add/courses`
**Description**: Add courses to a group
**Auth**: Required (Lecturer/Admin role)

#### GET `/groups/all/students/{group_id}`
**Description**: Get all students in a group
**Auth**: Required

#### GET `/groups/all/courses/{group_id}`
**Description**: Get all courses in a group
**Auth**: Required

#### POST `/groups/remove/students`
**Description**: Remove students from group
**Auth**: Required (Lecturer/Admin role)

#### POST `/groups/delete`
**Description**: Delete a group
**Auth**: Required (Admin role)

---

### 9. Lecturer Endpoints

#### GET `/lec/find/all`
**Description**: Get all lecturers
**Auth**: Required

#### GET `/lec/find/{id}`
**Description**: Get lecturer by ID
**Auth**: Required

#### GET `/lec/find/allcourses`
**Description**: Get all courses for logged-in lecturer
**Auth**: Required (Lecturer role)

#### GET `/lec/findallcoursesbylectureid/{id}`
**Description**: Get all courses for a lecturer
**Auth**: Required

#### POST `/lec/addcourse?lecturer=lecturer_id&course=course_id`
**Description**: Add course to lecturer
**Auth**: Required (Admin role)

#### DELETE `/lec/deletecourse?lecturer=lecturer_id&course=course_id`
**Description**: Remove course from lecturer
**Auth**: Required (Admin role)

---

### 10. Notification Endpoints

#### GET `/notification/find/all`
**Description**: Get all notifications
**Auth**: Required

#### POST `/notification/add/all`
**Description**: Generate notifications for all schedules
**Auth**: Required (Admin role)

#### POST `/notification/addbyscheduleid/{id}`
**Description**: Generate notification for a schedule
**Auth**: Required

#### DELETE `/notification/delete/all`
**Description**: Delete all notifications
**Auth**: Required (Admin role)

#### PATCH `/notification/setStatus/{id}`
**Description**: Mark notification as sent
**Auth**: Required

---

### 11. Hardware Device Endpoints

#### POST `/hardware/add/device`
**Description**: Register a hardware device
**Auth**: Required (Admin role)

**Request Body:**
```json
{
  "userName": "device_username",
  "deviceID": 1,
  "roomID": "room_id"
}
```

#### GET `/hardware/get/all`
**Description**: Get all registered devices
**Auth**: Required

---

### 12. Push Notification Endpoints

#### POST `/pushnotification/sendMessageToAllUsers/{message}`
**Description**: Send push notification to all users
**Auth**: Required

#### POST `/pushnotification/sendMessageToUser/{userId}/{message}`
**Description**: Send push notification to specific user
**Auth**: Required

#### POST `/pushnotification/saveUserId/{userId}`
**Description**: Save OneSignal user ID
**Auth**: Required

---

## Frontend-Backend Integration

### API Configuration

The frontend uses Axios for HTTP requests. The base URL is configured in:

**File**: `website/src/config/apiConfig.js` (newly created)

```javascript
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';
export default API_BASE_URL;
```

**File**: `website/src/index.js`

```javascript
import axios from 'axios';
import API_BASE_URL from './config/apiConfig';

axios.defaults.baseURL = API_BASE_URL;
```

### Authentication Flow

1. User enters credentials in login form
2. Frontend sends POST request to `/login`
3. Backend returns JWT token and role
4. Frontend stores token in localStorage
5. All subsequent requests include token in Authorization header

### API Call Pattern

```javascript
import axios from 'axios';

const auth = "Bearer " + localStorage.getItem("token");

axios.get('/endpoint', {
  headers: {
    Authorization: auth
  }
})
.then(response => {
  // Handle response
})
.catch(error => {
  // Handle error
});
```

### Error Handling

- **401 Unauthorized**: Token expired or invalid → Redirect to login
- **400 Bad Request**: Validation error → Show error message
- **500 Internal Server Error**: Server error → Show generic error message

---

## User Flows

### Student Flow

1. **Login** → `/login` → Redirects to `/home`
2. **View Courses** → `/courses/findcoursesbystudentid/{id}`
3. **View Timetable** → `/schedule/findscheduledetailsbystudent/{id}`
4. **Register for Courses** → `/courses/registration/add`
5. **View Attendance** → `/attendance/findattendancebystudentidandcourseid`

### Lecturer Flow

1. **Login** → `/login` → Redirects to `/lecturerdashboard`
2. **View Courses** → `/lec/find/allcourses`
3. **View Timetable** → `/schedule/findscheduledetailsbylecturer/{id}`
4. **Manage Groups** → `/groups/*` endpoints
5. **View Attendance** → `/courses/findattendancesbycourseid/{id}`

### Admin Flow

1. **Login** → `/login` → Redirects to `/adminpanel`
2. **Register Users** → `/admin/registration/*`
3. **Manage Courses** → `/courses/*` endpoints
4. **Manage Schedules** → `/schedule/*` endpoints
5. **Manage Departments** → `/department/*` endpoints
6. **Manage Rooms** → `/lecturerooms/*` endpoints
7. **View All Data** → Various GET endpoints

---

## Verification Guide

### Step 1: Verify Backend is Running

1. Open browser: `http://localhost:8080`
2. You should see Spring Boot error page (expected - no root endpoint)
3. Test login endpoint:
   ```bash
   curl -X POST http://localhost:8080/login \
     -H "Content-Type: application/json" \
     -d '{"userName":"test","password":"test"}'
   ```

### Step 2: Verify Frontend is Running

1. Open browser: `http://localhost:3000`
2. You should see the login page
3. Check browser console for any errors

### Step 3: Test Authentication

1. **Create Admin Account** (if not exists):
   - Use backend directly or create via database
   - Default admin credentials (if seeded):
     - Username: `admin`
     - Password: Check database or use registration endpoint

2. **Login Test**:
   - Enter credentials in login form
   - Should redirect to appropriate dashboard
   - Check localStorage for token

### Step 4: Test API Endpoints

**Using Browser DevTools:**
1. Open Network tab
2. Perform actions in frontend
3. Verify API calls are made correctly
4. Check request headers include Authorization token
5. Verify responses are correct

**Using Postman/Thunder Client:**
1. Import collection (create from endpoints above)
2. Set base URL: `http://localhost:8080`
3. Test each endpoint with proper authentication

### Step 5: Verify Database

1. Connect to MongoDB
2. Verify collections are created:
   - `students`
   - `lecturers`
   - `admins`
   - `courses`
   - `schedules`
   - `attendances`
   - `departments`
   - `lecturerooms`
   - `groups`
   - `notifications`

### Step 6: End-to-End Testing

**Student Registration Flow:**
1. Admin logs in
2. Navigate to Student Registration
3. Fill form and submit
4. Verify student is created
5. Check email for credentials (if configured)

**Course Registration Flow:**
1. Student logs in
2. Navigate to Course Registration
3. Select courses and submit
4. Verify courses are registered
5. Check timetable updates

**Attendance Flow:**
1. Lecturer views course attendance
2. Hardware device marks attendance (or simulate via API)
3. Verify attendance appears in frontend
4. Check attendance statistics update

---

## Troubleshooting

### Backend Issues

**Problem**: Backend won't start
- **Solution**: 
  - Check MongoDB is running
  - Verify `application.properties` configuration
  - Check Java version (should be 8+)
  - Check port 8080 is not in use

**Problem**: CORS errors
- **Solution**: 
  - Backend has CORS configuration in `WebSecurityConfig.java`
  - Verify allowed origins include `http://localhost:3000`

**Problem**: Authentication fails
- **Solution**:
  - Check user exists in database
  - Verify password is hashed correctly
  - Check JWT secret key configuration

### Frontend Issues

**Problem**: API calls fail with 404
- **Solution**:
  - Verify backend is running
  - Check API base URL in `.env` file
  - Verify endpoint paths match backend routes

**Problem**: CORS errors in browser
- **Solution**:
  - Backend should handle CORS
  - Check `WebSecurityConfig.java` for CORS settings
  - Verify frontend URL is in allowed origins

**Problem**: Token expired errors
- **Solution**:
  - Implement token refresh logic
  - Clear localStorage and redirect to login
  - Check token expiration time in backend

**Problem**: Page not found after login
- **Solution**:
  - Check React Router routes in `App.js`
  - Verify redirect paths match route definitions
  - Check role-based routing logic

### Database Issues

**Problem**: Data not persisting
- **Solution**:
  - Verify MongoDB connection string
  - Check database name matches configuration
  - Verify collections are created

**Problem**: Connection refused
- **Solution**:
  - Check MongoDB service is running
  - Verify connection string format
  - Check firewall settings

### Integration Issues

**Problem**: Frontend can't connect to backend
- **Solution**:
  - Verify both servers are running
  - Check API base URL configuration
  - Test backend endpoints directly with Postman
  - Check network tab in browser DevTools

**Problem**: Data not displaying
- **Solution**:
  - Check API responses in Network tab
  - Verify data structure matches frontend expectations
  - Check console for JavaScript errors
  - Verify authentication token is valid

---

## Additional Notes

### Environment Variables

Create `.env` file in `website/` directory:
```env
REACT_APP_API_BASE_URL=http://localhost:8080
```

### Default Ports

- **Backend**: 8080
- **Frontend**: 3000
- **MongoDB**: 27017

### Security Considerations

- JWT tokens expire (check configuration)
- Passwords are hashed using BCrypt
- CORS is configured for specific origins
- Role-based access control on endpoints

### Deployment

**Backend Deployment:**
- Build JAR: `mvn clean package`
- Run: `java -jar target/embeded-systems.jar`
- Configure environment variables for production

**Frontend Deployment:**
- Build: `npm run build`
- Serve `build/` folder using nginx or similar
- Update API base URL to production backend URL

---

## Support

For issues or questions:
1. Check this documentation
2. Review error logs
3. Verify configuration files
4. Test endpoints individually
5. Check database state

---

**Last Updated**: February 2026
**Version**: 1.0

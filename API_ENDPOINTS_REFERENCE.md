# API Endpoints Quick Reference

This is a quick reference guide for all API endpoints. For detailed documentation, see `PROJECT_DOCUMENTATION.md`.

## Base URL
- **Development**: `http://localhost:8080`
- **Production**: Update in frontend `.env` file

## Authentication
All protected endpoints require: `Authorization: Bearer <token>`

---

## Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/login` | No | Login and get JWT token |

---

## User Management

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/student/getdetailsfromsession` | Yes | Student | Get logged-in student details |
| GET | `/lecturer/getdetailsfromsession` | Yes | Lecturer | Get logged-in lecturer details |
| POST | `/admin/registration/student` | Yes | Admin | Register new student |
| POST | `/admin/registration/lecturer` | Yes | Admin | Register new lecturer |
| POST | `/admin/registration/admin` | Yes | Admin | Register new admin |
| GET | `/admin/all/students` | Yes | Admin | Get all students |

---

## Courses

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/courses/all` | Yes | All | Get all courses |
| GET | `/courses/find/{id}` | Yes | All | Get course by ID |
| POST | `/courses/add` | Yes | Admin | Add new course |
| PUT | `/courses/update/{id}` | Yes | Admin | Update course |
| DELETE | `/courses/delete/{id}` | Yes | Admin | Delete course |
| GET | `/courses/findbysemesteranddepartment` | Yes | All | Find by semester & department |
| GET | `/courses/findcoursesbystudentid/{id}` | Yes | All | Get courses for student |
| GET | `/courses/findstudentsbycourseid/{id}` | Yes | All | Get students in course |
| POST | `/courses/registration/add` | Yes | Student | Register for courses |

---

## Attendance

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/attendance/all` | Yes | All | Get all attendance records |
| GET | `/attendance/findattendancebystudentidandcourseid` | Yes | All | Get attendance by student & course |
| GET | `/courses/findattendancesbycourseid/{id}` | Yes | All | Get attendance for course |
| POST | `/attendance/addlog` | Yes | Device | Add single attendance log |
| POST | `/attendance/addcompleterecord` | Yes | Device | Add complete attendance record |
| POST | `/attendance/addrecord` | Yes | Device | Add attendance record (new format) |

---

## Schedule/Timetable

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/schedule/find/all` | Yes | All | Get all schedules |
| POST | `/schedule/add` | Yes | Admin/Lecturer | Add schedule item |
| POST | `/schedule/add/all` | Yes | Admin | Add multiple schedules |
| GET | `/schedule/findbycourse/{id}` | Yes | All | Get schedules for course |
| GET | `/schedule/findbylecturer/{id}` | Yes | All | Get schedules for lecturer |
| GET | `/schedule/findbystudent/{id}` | Yes | All | Get schedules for student |
| GET | `/schedule/findscheduledetailsbystudent/{id}` | Yes | Student | Get formatted timetable for student |
| GET | `/schedule/findscheduledetailsbylecturer/{id}` | Yes | Lecturer | Get formatted timetable for lecturer |
| PUT | `/schedule/updatescheduledetails` | Yes | Admin/Lecturer | Update schedule |
| DELETE | `/schedule/delete/{id}` | Yes | Admin | Delete schedule |

---

## Departments

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/department/all` | Yes | All | Get all departments |
| GET | `/department/find/{id}` | Yes | All | Get department by ID |
| POST | `/department/add` | Yes | Admin | Add department |
| PUT | `/department/update/{id}` | Yes | Admin | Update department |
| DELETE | `/department/delete/{id}` | Yes | Admin | Delete department |

---

## Lecture Rooms

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/lecturerooms/all` | Yes | All | Get all lecture rooms |
| GET | `/lecturerooms/find/{id}` | Yes | All | Get room by ID |
| GET | `/lecturerooms/findbydevice/{id}` | Yes | All | Find room by device ID |
| POST | `/lecturerooms/add` | Yes | Admin | Add lecture room |
| PUT | `/lecturerooms/update/{id}` | Yes | Admin | Update lecture room |
| DELETE | `/lecturerooms/delete/{id}` | Yes | Admin | Delete lecture room |

---

## Groups

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/groups/all` | Yes | All | Get all group names |
| POST | `/groups/create` | Yes | Lecturer/Admin | Create group |
| GET | `/groups/all/students/{group_id}` | Yes | All | Get students in group |
| GET | `/groups/all/courses/{group_id}` | Yes | All | Get courses in group |
| POST | `/groups/add/students` | Yes | Lecturer/Admin | Add students to group |
| POST | `/groups/add/lecturers` | Yes | Admin | Add lecturers to group |
| POST | `/groups/add/courses` | Yes | Lecturer/Admin | Add courses to group |
| POST | `/groups/remove/students` | Yes | Lecturer/Admin | Remove students |
| POST | `/groups/delete` | Yes | Admin | Delete group |

---

## Lecturers

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/lec/find/all` | Yes | All | Get all lecturers |
| GET | `/lec/find/{id}` | Yes | All | Get lecturer by ID |
| GET | `/lec/find/allcourses` | Yes | Lecturer | Get courses for logged-in lecturer |
| GET | `/lec/findallcoursesbylectureid/{id}` | Yes | All | Get courses for lecturer |
| POST | `/lec/addcourse` | Yes | Admin | Add course to lecturer |
| DELETE | `/lec/deletecourse` | Yes | Admin | Remove course from lecturer |

---

## Notifications

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/notification/find/all` | Yes | All | Get all notifications |
| POST | `/notification/add/all` | Yes | Admin | Generate all notifications |
| POST | `/notification/addbyscheduleid/{id}` | Yes | All | Generate notification for schedule |
| DELETE | `/notification/delete/all` | Yes | Admin | Delete all notifications |
| PATCH | `/notification/setStatus/{id}` | Yes | All | Mark notification as sent |

---

## Hardware Devices

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/hardware/get/all` | Yes | All | Get all devices |
| POST | `/hardware/add/device` | Yes | Admin | Register device |

---

## Push Notifications

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| POST | `/pushnotification/sendMessageToAllUsers/{message}` | Yes | Admin | Send to all users |
| POST | `/pushnotification/sendMessageToUser/{userId}/{message}` | Yes | Admin | Send to specific user |
| POST | `/pushnotification/saveUserId/{userId}` | Yes | All | Save OneSignal user ID |
| GET | `/pushnotification/getUsers` | Yes | Admin | Get all registered users |

---

## Request/Response Examples

### Login
```bash
POST /login
Content-Type: application/json

{
  "userName": "E16242",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "ROLE_STUDENT"
}
```

### Get Courses (with auth)
```bash
GET /courses/all
Authorization: Bearer <token>

Response:
[
  {
    "courseID": "id",
    "courseNumber": "CO321",
    "courseName": "Database Systems",
    ...
  }
]
```

### Register Student
```bash
POST /admin/registration/student
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "department": "dept_id",
  "semester": 1,
  "regNumber": "E/16/242",
  "year": 2020
}
```

---

## Testing Endpoints

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{"userName":"admin","password":"password"}'
```

**Get Departments (with token):**
```bash
curl http://localhost:8080/department/all \
  -H "Authorization: Bearer <token>"
```

### Using Postman

1. Create new request
2. Set method and URL
3. For protected endpoints:
   - Go to Authorization tab
   - Select "Bearer Token"
   - Paste token from login response
4. For POST requests:
   - Go to Body tab
   - Select "raw" and "JSON"
   - Paste JSON payload

---

## Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 200 | Success | - |
| 400 | Bad Request | Check request body format |
| 401 | Unauthorized | Check token or login again |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Check endpoint URL |
| 500 | Server Error | Check backend logs |

---

For detailed documentation, see `PROJECT_DOCUMENTATION.md`

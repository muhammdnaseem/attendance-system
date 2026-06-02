# Attendance System – Complete Usage Documentation

This guide explains how to use the application as **Admin**, **Lecturer**, and **Student**, and how the admin can view and manage students.

**Related guides:**
- **Student & Lecturer login:** See **[LOGIN_GUIDELINES.md](LOGIN_GUIDELINES.md)** for how students and lecturers get accounts and sign in.
- **Fingerprint (e.g. laptop):** See **[FINGERPRINT_SETUP.md](FINGERPRINT_SETUP.md)** for adding fingerprint login and flow.

---

## 1. Getting Started

### 1.1 Run the application 

1. **Backend** (Node.js):
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Backend runs at: **http://localhost:8080**

2. **Frontend** (React):
   ```bash
   cd website
   npm install
r   npm start
   ```
   Frontend runs at: **http://localhost:3000**

3. **MongoDB** must be running (local or Atlas).

### 1.2 Default admin login

- **URL:** http://localhost:3000  
- **Usename:** `admin`  
- **Password:** `admin123`  

(If needed, create this admin by running: `cd backend && node scripts/seed-admin.js`)

---

## 2. Admin Usage

### 2.1 Admin Panel

After logging in as **Admin**, you are taken to the **Admin Panel**. From here you can:

| Action | Button / Link | What it does |
|--------|----------------|--------------|
| **View student list** | **VIEW – STUDENT LIST** | Opens a table of all registered students. |
| **Manage courses** | **MANAGE – COURSES** | Add, edit, and delete courses (course code, name, semester, department, days). Required before building timetables. |
| **Create student accounts** | **CREATE – STUDENT ACCOUNTS** | Register new students (form: name, email, reg number, department, semester, year). |
| **Create lecturer accounts** | **CREATE – LECTURER ACCOUNTS** | Register new lecturers (form: username, name, email, department). |
| **Create admin accounts** | **CREATE – ADMIN ACCOUNTS** | Register new admins (form: username, email). Password is auto-generated. |
| **Delete accounts** | **DELETE – ACCOUNTS** | Delete student, lecturer/admin, group, or batch by ID/name. |
| **Student groups** | **STUDENT – GROUPS** | Create and manage groups; add/remove students. |
| **Modify timetables** | **MODIFY – TIMETABLES** | Open lecturer list; select a lecturer to view, create, or edit their timetable (add slots: course, room, day, time). |

### 2.2 Viewing and managing students

- **View list of students**
  - From Admin Panel, click **VIEW – STUDENT LIST** (or go to **http://localhost:3000/studentlist**).
  - The page shows a table: Registration No., First Name, Last Name, Email, Department, Semester, Year.
  - Only admins can open this page (requires admin token).

- **Add students**
  - Admin Panel → **CREATE – STUDENT ACCOUNTS**.
  - Fill: First Name, Last Name, Email, Semester, Registration Number, Department, Year of Admission.
  - **Registration number** is accepted in two formats: `E/16/242` (E/year/number) or `SE120222018` (e.g. 2 letters + 9 digits). Students log in with this as their username.
  - Submit. You can set an optional password; otherwise it is auto-generated and shown once in the success message.

- **Delete / manage students**
  - **DELETE – ACCOUNTS** → use the “Student Account” card: enter the student’s **Registration Number** and click Delete (backend must implement delete by reg number if not already).
  - For bulk or advanced management, use the backend API (see **Section 5**).

### 2.3 Managing courses

- **Open course list:** Admin Panel → **MANAGE – COURSES** (or go to **http://localhost:3000/courselist**).
- **Add a course:** Click **Add course**, then fill: Course code (e.g. `CO321`), Course name, Department, Semester (1–8), Days per week. Click **Add**.
- **Edit a course:** In the table, click **Edit** on the row, change fields, then **Save**.
- **Delete a course:** Click **Delete** on the row and confirm. (Ensure the course is not in use in timetables if you rely on that data.)
- Courses are required before you can assign them to timetable slots (see **2.4**).

### 2.4 Creating and managing timetables

1. **Prerequisites:** Create **courses** (MANAGE – COURSES) and **lecturers** (CREATE – LECTURER ACCOUNTS). Lecture rooms are usually preconfigured in the backend.
2. **Open timetable:** Admin Panel → **MODIFY – TIMETABLES**. You will see the **Lecturer List**.
3. **Select a lecturer:** Click a lecturer card (or “View timetable →”). You are taken to that lecturer’s timetable view.
4. **View existing slots:** The week view shows Monday–Friday; each day lists existing schedule slots (time, course, room, lab/lecture).
5. **Add a slot:** Use the **Add schedule** (or similar) form: choose **Day**, **Start time**, **End time**, **Course**, **Room**, and **Lab/Lecture**. Then add it to the list and click **Submit** (or “Submit all schedules”) to save to the backend.
6. **Edit or delete a slot:** Use the edit/delete controls on each slot on the timetable, then submit if required.
7. Timetables are stored per lecturer; students see their own timetable based on their registered courses and the schedules linked to those courses.

### 2.5 Managing lecturers

- **Create lecturers:** Admin Panel → **CREATE – LECTURER ACCOUNTS** (username, name, email, department; optional password).
- **View lecturers:** The same **MODIFY – TIMETABLES** screen shows the Lecturer List; each card opens that lecturer’s timetable.

### 2.6 Student groups

- Admin Panel → **STUDENT – GROUPS**.
- Create a group (e.g. “Group A”).
- Search for students by ID (e.g. `E/16/242`) and add them to the group.
- Edit/delete groups as needed.

---

## 3. Lecturer Usage

### 3.1 Lecturer dashboard

- Login with a **lecturer** account.
- You are taken to the **Lecturer Dashboard**.
- You can:
  - Search by **Course Code** (e.g. `CO321`).
  - Open **Student Groups**.
  - Open **My Timetables**.

### 3.2 Viewing attendance and courses

- Attendance and course-related screens are available from the dashboard and navigation.
- Timetables show your scheduled courses and slots.

---

## 4. Student Usage

### 4.1 Student home

- Login with a **student** account (username is usually the registration number).
- You are taken to the **Student Home** dashboard.

### 4.2 Course registration

- Use the **Course Registration** section.
- Enter your password to confirm.
- Select the courses you want and submit.

### 4.3 Timetable and attendance

- **My Timetable:** View your schedule.
- **Attendance:** View attendance for your courses (from the relevant menu/page).

---

## 5. Backend API (for admins / integration)

Base URL: **http://localhost:8080**

### 5.1 Authentication

- **POST** `/login`  
  Body: `{ "userName": "admin", "password": "admin123" }`  
  Response: `{ "token": "...", "role": "ROLE_ADMIN" }`.  
  Use `token` in the **Authorization** header: `Bearer <token>`.

### 5.2 Student management (admin)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/all/students` | Get all students (used by the “Student List” page). |
| POST | `/admin/registration/student` | Register a new student. |

**Example – get all students (e.g. from Postman):**

1. Login with POST `/login` and copy the `token`.
2. **GET** `http://localhost:8080/admin/all/students`  
   Header: `Authorization: Bearer <token>`.

**Example – register a student:**

- **POST** `http://localhost:8080/admin/registration/student`  
- Headers: `Authorization: Bearer <token>`, `Content-Type: application/json`  
- Body (example):
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@university.edu",
    "department": "<departmentId>",
    "semester": 1,
    "regNumber": "E/16/242",
    "year": 2020
  }
  ```

### 5.3 Other useful admin endpoints

- **POST** `/admin/registration/lecturer` – Register lecturer.
- **POST** `/admin/registration/admin` – Register admin.
- **GET** `/department/all` – List departments (to get IDs for student/lecturer forms).
- **GET** `/lec/find/all` – List lecturers.
- **GET** `/courses/all` – List all courses (admin).
- **POST** `/courses/add` – Add a course (admin). Body: `courseNumber`, `courseName`, `semester`, `departmentName`, `days`.
- **PUT** `/courses/update/:id` – Update a course (admin).
- **DELETE** `/courses/delete/:id` – Delete a course (admin).

---

## 6. Summary: Can the admin see and manage students?

| Need | How |
|------|-----|
| **See list of students** | Admin Panel → **VIEW – STUDENT LIST** (or `/studentlist`). |
| **Manage courses** | Admin Panel → **MANAGE – COURSES** (or `/courselist`). Add, edit, delete courses. |
| **Add students** | Admin Panel → **CREATE – STUDENT ACCOUNTS** (or API `POST /admin/registration/student`). Reg. number: e.g. `E/16/242` or `SE120222018`. |
| **Remove students** | Admin Panel → **DELETE – ACCOUNTS** → Student Account card (by Registration Number). |
| **Manage groups** | Admin Panel → **STUDENT – GROUPS** (create groups, add/remove students). |
| **Create / manage timetables** | Admin Panel → **MODIFY – TIMETABLES** → select lecturer → add/edit/delete slots (course, room, day, time) → submit. |

---

## 7. Troubleshooting

- **GroupCard error (“Nothing was returned from render”)**  
  Fixed: `GroupCard` now returns `null` when there is no group name or when filtered out by search, so the error should be gone.

- **401 on API calls**  
  Login again and use the new token in the `Authorization` header.

- **403 on some pages**  
  Ensure you are logged in with the correct role (Admin / Lecturer / Student).

- **Student list empty**  
  Register students first via **CREATE – STUDENT ACCOUNTS** or the registration API.

---

## 8. File reference

| Purpose | Location |
|--------|----------|
| Admin panel | `website/src/pages/adminPanel.jsx` |
| Student list page | `website/src/pages/studentList.jsx` |
| Course list (admin) | `website/src/pages/courseList.jsx` |
| Student registration form | `website/src/pages/stdForm.jsx` |
| Group cards (fix for render) | `website/src/components/groupCard.jsx` |
| Backend – get all students | `backend/routes/admin.js` → GET `/admin/all/students` |
| Backend – student registration | `backend/services/adminService.js` |

For more API details, see **API_ENDPOINTS_REFERENCE.md** and **BACKEND_SETUP.md**.

---

## 9. Other documentation

| Document | Purpose |
|----------|---------|
| **LOGIN_GUIDELINES.md** | How students and lecturers get accounts and log in (passwords, usernames). |
| **FINGERPRINT_SETUP.md** | How to add fingerprint authentication (e.g. laptop/Windows Hello) and implementation flow. |

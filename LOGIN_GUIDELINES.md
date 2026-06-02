# Login Guidelines – Student & Lecturer

This document explains how **Students** and **Lecturers** get their accounts and how they sign in.

---

## 1. Who Creates Student and Lecturer Accounts?

Only an **Admin** can create student and lecturer accounts.

- **Students** are registered by Admin via **Admin Panel → CREATE STUDENT ACCOUNTS** (or API `POST /admin/registration/student`).
- **Lecturers** are registered by Admin via **Admin Panel → CREATE LECTURER ACCOUNTS** (or API `POST /admin/registration/lecturer`).

---

## 2. How Do Students and Lecturers Get Their Password?

When Admin creates a **Student** or **Lecturer**:

- The backend **auto-generates a password** (they do not choose it during registration).
- The API response includes the new user and the **plain password** (see below).
- **Important:** The system does not send this password by email unless you add that feature. So the admin must:
  - Copy the password from the API response (Postman or browser dev tools), or  
  - Check the database, or  
  - Use a “set password” / “forgot password” flow if you add one.

**Example response when Admin creates a student:**

```json
{
  "Student": {
    "firstName": "John",
    "lastName": "Doe",
    "userName": "E/16/242",
    "email": "john@university.edu",
    ...
  },
  "password": "a1b2c3d4e5f6"
}
```

The admin should give **userName** (and **password**) to the student or lecturer through a secure channel (e.g. in person, secure message, or your own password-delivery system).

---

## 3. Student Login

### 3.1 What the student needs

- **Username:** Same as **Registration Number** (e.g. `E/16/242`).  
  The backend sets `userName = regNumber` for students.
- **Password:** The one generated when the admin created the account (admin must share it).

### 3.2 Where to login

- Open: **http://localhost:3000**
- Use the same **Sign In** page as everyone else.
- Enter:
  - **User Name:** e.g. `E/16/242`
  - **Password:** (the generated password)

### 3.3 After login

- Role is **ROLE_STUDENT**.
- The app redirects to **Student Home** (`/home`).
- From there the student can:
  - Register for courses
  - View timetable
  - View attendance
  - Use student groups (if allowed)

### 3.4 Summary for students

| Item        | Value / Action                                      |
|------------|------------------------------------------------------|
| Login URL  | http://localhost:3000                               |
| Username   | Registration Number (e.g. E/16/242)                 |
| Password   | Given by admin (from registration response or DB)   |
| After login| Student Home → courses, timetable, attendance       |

---

## 4. Lecturer Login

### 4.1 What the lecturer needs

- **Username:** The **User Name** the admin entered when creating the lecturer (e.g. `jane.smith`).
- **Password:** The one generated when the admin created the account (admin must share it).

### 4.2 Where to login

- Open: **http://localhost:3000**
- Use the same **Sign In** page.
- Enter:
  - **User Name:** e.g. `jane.smith`
  - **Password:** (the generated password)

### 4.3 After login

- Role is **ROLE_LECTURER**.
- The app redirects to **Lecturer Dashboard** (`/lecturerdashboard`).
- From there the lecturer can:
  - Search by course code
  - Open Student Groups
  - Open My Timetables
  - View and manage their courses and schedule

### 4.4 Summary for lecturers

| Item        | Value / Action                                      |
|------------|------------------------------------------------------|
| Login URL  | http://localhost:3000                               |
| Username   | Set by admin (e.g. jane.smith)                      |
| Password   | Given by admin (from registration response or DB)   |
| After login| Lecturer Dashboard → courses, groups, timetables    |

---

## 5. Quick Reference

| Role     | Username is              | Password source              | Redirect after login   |
|----------|--------------------------|------------------------------|-------------------------|
| Admin    | Set by admin (e.g. admin) | Set by seed / first-admin    | Admin Panel             |
| Student  | Registration Number      | Generated when admin creates | Student Home            |
| Lecturer | Set by admin             | Generated when admin creates | Lecturer Dashboard      |

---

## 6. For Admins: How to Give Students/Lecturers Their Login

1. **Create the account** (Admin Panel or API).
2. **Get the password** from the API response (or from DB if you store it).
3. **Tell the user:**
   - **Students:** “Your username is your registration number (e.g. E/16/242). Your temporary password is …”
   - **Lecturers:** “Your username is … (e.g. jane.smith). Your temporary password is …”
4. **Optional:** Add a “Change password” or “Forgot password” feature and document it here once implemented.

---

## 7. Troubleshooting

- **“Username or Password is Incorrect”**  
  Confirm username and password; for students use the exact registration number. If the user never received a password, create a new account or reset password in DB and share the new one.

- **Student can’t log in**  
  Ensure they use **Registration Number** as username (e.g. `E/16/242`), not email or full name.

- **Lecturer can’t log in**  
  Ensure they use the **exact username** the admin set (e.g. `jane.smith`), and the correct generated password.

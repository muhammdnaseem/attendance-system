# Admin Sign In

## First admin (already created)

The first admin has been created with:

| Field    | Value      |
|----------|------------|
| **userName** | `admin`  |
| **password** | `admin123` |

---

## How to sign in

### 1. From Postman (or any HTTP client)

- **Method:** `POST`
- **URL:** `http://localhost:8080/login`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
  ```json
  {
    "userName": "admin",
    "password": "admin123"
  }
  ```

**Example response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "ROLE_ADMIN"
}
```

Use the `token` value in the **Authorization** header for protected routes:
```
Authorization: Bearer <paste-token-here>
```

---

### 2. From the website (React frontend)

1. Open: `http://localhost:3000`
2. On the login page enter:
   - **Username:** `admin`
   - **Password:** `admin123`
3. Click Login.

---

## Create another admin later

After you are signed in as admin:

- **Method:** `POST`
- **URL:** `http://localhost:8080/admin/registration/admin`
- **Headers:**
  - `Content-Type: application/json`
  - `Authorization: Bearer <your-login-token>`
- **Body:**
  ```json
  {
    "firstName": "Another",
    "lastName": "Admin",
    "email": "another@example.com",
    "userName": "anotheradmin"
  }
  ```
  (Password is auto-generated; check response or database.)

---

## One-time setup: create first admin via API

If you ever need to create the **first** admin via HTTP (e.g. Postman) instead of the seed script:

- **Method:** `POST`
- **URL:** `http://localhost:8080/setup/first-admin`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "userName": "admin",
    "password": "admin123",
    "email": "admin@example.com"
  }
  ```

This only works when there are **no** admins in the database.

---

## Reset admin password (run script again)

From the project root, in a terminal:

```bash
cd backend
node scripts/seed-admin.js
```

This will create the admin if missing, or set the password to `admin123` if the admin already exists.

# API Verification Guide

This guide explains how to verify that the frontend and backend are properly integrated and all APIs are working correctly.

## Prerequisites

✅ Both servers should be running:
- **Backend**: `http://localhost:8080`
- **Frontend**: `http://localhost:3000`

## Verification Methods

### Method 1: Browser Developer Tools (Recommended)

This is the easiest way to verify API integration in real-time.

#### Steps:

1. **Open Browser Developer Tools**
   - Press `F12` or `Right-click → Inspect`
   - Go to the **Network** tab

2. **Open the Frontend Application**
   - Navigate to: `http://localhost:3000`

3. **Monitor API Calls**
   - All API requests will appear in the Network tab
   - Filter by "XHR" or "Fetch" to see only API calls
   - Check the following:

#### What to Verify:

**✅ Request URL**
- Should point to `http://localhost:8080`
- Example: `http://localhost:8080/login`

**✅ Request Headers**
- For authenticated requests, check for:
  ```
  Authorization: Bearer <token>
  ```
- Content-Type should be `application/json`

**✅ Request Status**
- Look for `200 OK` for successful requests
- `401 Unauthorized` means authentication failed
- `404 Not Found` means endpoint doesn't exist
- `500 Internal Server Error` means backend error

**✅ Response Data**
- Click on any request to see:
  - **Headers**: Request/Response headers
  - **Payload**: Request body sent
  - **Response**: JSON data received
  - **Preview**: Formatted response

#### Example Verification Flow:

1. **Login API**
   ```
   POST http://localhost:8080/login
   Status: 200 OK
   Response: { "token": "...", "role": "ROLE_STUDENT" }
   ```

2. **Get Courses API** (after login)
   ```
   GET http://localhost:8080/courses/all
   Headers: Authorization: Bearer <token>
   Status: 200 OK
   Response: [{ "courseID": "...", "courseName": "..." }]
   ```

3. **Get Student Details**
   ```
   GET http://localhost:8080/student/getdetailsfromsession
   Headers: Authorization: Bearer <token>
   Status: 200 OK
   Response: { "result1": "...", "result2": "..." }
   ```

---

### Method 2: Using Postman or cURL

Test APIs directly without the frontend.

#### Step 1: Get Authentication Token

**Using cURL:**
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "your_username",
    "password": "your_password"
  }'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "ROLE_STUDENT"
}
```

**Using Postman:**
1. Create new POST request
2. URL: `http://localhost:8080/login`
3. Body → raw → JSON:
   ```json
   {
     "userName": "your_username",
     "password": "your_password"
   }```
4. Send request
5. Copy the token from response

#### Step 2: Test Protected Endpoints

**Using cURL:**
```bash
# Replace <token> with actual token from Step 1
curl -X GET http://localhost:8080/courses/all \
  -H "Authorization: Bearer <token>"
```

**Using Postman:**
1. Create new GET request
2. URL: `http://localhost:8080/courses/all`
3. Headers tab → Add:
   - Key: `Authorization`
   - Value: `Bearer <token>`
4. Send request

---

### Method 3: Browser Console

Check for JavaScript errors and API configuration.

#### Steps:

1. **Open Browser Console**
   - Press `F12` → Go to **Console** tab

2. **Check API Configuration**
   ```javascript
   // In browser console, check if API base URL is correct
   console.log(process.env.REACT_APP_API_BASE_URL);
   // Should output: http://localhost:8080
   ```

3. **Check for Errors**
   - Look for red error messages
   - Common errors:
     - `Network Error`: Backend not running
     - `401 Unauthorized`: Invalid or expired token
     - `CORS Error`: Backend CORS configuration issue
     - `404 Not Found`: Wrong endpoint URL

4. **Check localStorage**
   ```javascript
   // Check if token is stored
   localStorage.getItem('token');
   // Should return JWT token string
   ```

---

## Key APIs to Verify

### 1. Authentication APIs

| Endpoint | Method | Auth Required | How to Test |
|----------|--------|---------------|-------------|
| `/login` | POST | No | Login from frontend or Postman |

**Verification:**
- ✅ Login form submits successfully
- ✅ Token received in response
- ✅ Token stored in localStorage
- ✅ User redirected to dashboard

---

### 2. User Session APIs

| Endpoint | Method | Auth Required | Role |
|----------|--------|---------------|------|
| `/student/getdetailsfromsession` | GET | Yes | Student |
| `/lecturer/getdetailsfromsession` | GET | Yes | Lecturer |

**Verification:**
- ✅ After login, user details are fetched
- ✅ User name/ID displayed in UI
- ✅ Role-based dashboard loads correctly

---

### 3. Course APIs

| Endpoint | Method | Auth Required | How to Test |
|----------|--------|---------------|-------------|
| `/courses/all` | GET | Yes | View courses page |
| `/courses/find/{id}` | GET | Yes | Click on course |
| `/courses/add` | POST | Yes | Admin: Add course form |
| `/courses/findcoursesbystudentid/{id}` | GET | Yes | Student: View my courses |

**Verification:**
- ✅ Courses list loads
- ✅ Course details display correctly
- ✅ Course registration works
- ✅ Student sees their enrolled courses

---

### 4. Attendance APIs

| Endpoint | Method | Auth Required | How to Test |
|----------|--------|---------------|-------------|
| `/attendance/all` | GET | Yes | View attendance page |
| `/attendance/findattendancebystudentidandcourseid` | GET | Yes | Student: View attendance for course |
| `/courses/findattendancesbycourseid/{id}` | GET | Yes | Lecturer: View course attendance |

**Verification:**
- ✅ Attendance records display
- ✅ Attendance percentage calculated correctly
- ✅ Filter by course/student works

---

### 5. Schedule/Timetable APIs

| Endpoint | Method | Auth Required | How to Test |
|----------|--------|---------------|-------------|
| `/schedule/find/all` | GET | Yes | View timetable page |
| `/schedule/findscheduledetailsbystudent/{id}` | GET | Yes | Student: View my timetable |
| `/schedule/findscheduledetailsbylecturer/{id}` | GET | Yes | Lecturer: View my timetable |

**Verification:**
- ✅ Timetable displays correctly
- ✅ Schedule items show correct times/rooms
- ✅ Filter by day/week works

---

### 6. Department APIs

| Endpoint | Method | Auth Required | How to Test |
|----------|--------|---------------|-------------|
| `/department/all` | GET | Yes | View departments page |
| `/department/add` | POST | Yes | Admin: Add department form |

**Verification:**
- ✅ Departments list loads
- ✅ Department dropdowns populate correctly

---

## Common Issues and Solutions

### Issue 1: CORS Errors

**Symptom:**
```
Access to XMLHttpRequest at 'http://localhost:8080/...' from origin 'http://localhost:3000' 
has been blocked by CORS policy
```

**Solution:**
- Verify backend CORS configuration allows `http://localhost:3000`
- Check backend is running on port 8080
- Verify `.env` file has correct API URL

---

### Issue 2: 401 Unauthorized

**Symptom:**
- All API calls return 401
- User gets logged out frequently

**Solution:**
- Check token is being sent in Authorization header
- Verify token hasn't expired
- Check token format: `Bearer <token>` (with space)
- Try logging in again to get fresh token

---

### Issue 3: Network Error / Connection Refused

**Symptom:**
- All API calls fail
- Error: "Network Error" or "ERR_CONNECTION_REFUSED"

**Solution:**
- Verify backend is running: `http://localhost:8080`
- Check MongoDB is running
- Verify port 8080 is not in use by another application
- Check firewall settings

---

### Issue 4: 404 Not Found

**Symptom:**
- API calls return 404
- Endpoint doesn't exist

**Solution:**
- Verify endpoint URL is correct
- Check API base URL in `.env` file
- Verify backend routes are configured correctly
- Check `API_ENDPOINTS_REFERENCE.md` for correct endpoints

---

### Issue 5: Wrong API Base URL

**Symptom:**
- Frontend calls wrong URL
- Still calling old Heroku URL

**Solution:**
- Check `.env` file: `REACT_APP_API_BASE_URL=http://localhost:8080`
- Restart frontend server after changing `.env`
- Clear browser cache
- Check `website/src/config/apiConfig.js` uses environment variable

---

## Quick Verification Checklist

Use this checklist to quickly verify integration:

- [ ] Backend running on `http://localhost:8080`
- [ ] Frontend running on `http://localhost:3000`
- [ ] `.env` file exists with correct API URL
- [ ] `application.properties` exists in backend
- [ ] MongoDB is running
- [ ] Can access frontend in browser
- [ ] Login page loads
- [ ] Login API call succeeds (check Network tab)
- [ ] Token received and stored
- [ ] Dashboard loads after login
- [ ] API calls include Authorization header
- [ ] No CORS errors in console
- [ ] No 401 errors (unless not logged in)
- [ ] Data displays correctly in UI

---

## Testing Different User Roles

### Student Role
1. Login as student
2. Verify:
   - ✅ Can view own courses
   - ✅ Can view own attendance
   - ✅ Can view own timetable
   - ✅ Cannot access admin features

### Lecturer Role
1. Login as lecturer
2. Verify:
   - ✅ Can view assigned courses
   - ✅ Can view course attendance
   - ✅ Can view own timetable
   - ✅ Cannot access admin features

### Admin Role
1. Login as admin
2. Verify:
   - ✅ Can view all courses
   - ✅ Can add/edit/delete courses
   - ✅ Can register users
   - ✅ Can manage departments
   - ✅ Can manage schedules

---

## Advanced Verification

### Check API Response Times

In Network tab, check:
- Response time should be < 500ms for local development
- If slow, check MongoDB connection
- Check backend logs for errors

### Verify Token Expiration

1. Login and get token
2. Wait for token expiration (check JWT expiration time)
3. Make API call
4. Should get 401 and redirect to login

### Test Error Handling

1. Stop backend server
2. Try to make API call from frontend
3. Should show appropriate error message
4. Should not crash the application

---

## Summary

**Best Practice:**
1. Always check Browser DevTools → Network tab first
2. Verify request URL, headers, and response
3. Check browser console for JavaScript errors
4. Use Postman for direct API testing
5. Test with different user roles

**Success Indicators:**
- ✅ All API calls return 200 OK (when authenticated)
- ✅ Token is included in Authorization header
- ✅ Data displays correctly in UI
- ✅ No CORS or network errors
- ✅ User can navigate through all features

---

**Need Help?**
- Check `API_ENDPOINTS_REFERENCE.md` for endpoint details
- Check `PROJECT_DOCUMENTATION.md` for complete API documentation
- Check `INTEGRATION_SUMMARY.md` for integration details

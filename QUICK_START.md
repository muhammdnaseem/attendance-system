# Quick Start Guide

This guide will help you get the project up and running quickly.

## Prerequisites Checklist

- [ ] Node.js 14+ and npm installed (for both backend and frontend)
- [ ] MongoDB installed and running (or MongoDB Atlas account)
- [ ] Git (optional, for cloning)

## Step-by-Step Setup

### 1. Start MongoDB

**Windows:**
```bash
# If installed as service, it should start automatically
# Or run manually:
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
# or
mongod
```

**MongoDB Atlas (Cloud):**
- No local installation needed
- Use connection string from Atlas dashboard

### 2. Configure Backend (Node.js)

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - The `.env` file is already created with default values
   - Update `MONGODB_URI` if using MongoDB Atlas or different connection string
   - Update `JWT_SECRET` for production (important!)

4. Run backend:
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   npm start
   ```

5. Verify backend is running:
   - Open: http://localhost:8080
   - You should see: `{"message":"Attendance System API","status":"running","version":"1.0.0"}`

### 3. Configure Frontend

1. Navigate to frontend directory:
   ```bash
   cd "Automated Timetable and Attendance System (1)\Attendance system\website"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Verify `.env` file exists (already created):
   ```env
   REACT_APP_API_BASE_URL=http://localhost:8080
   ```

4. Start frontend:
   ```bash
   npm start
   ```

5. Browser should open automatically at: http://localhost:3000

### 4. First Login

**Option 1: Create Admin Account via API**

Using Postman or curl:
```bash
curl -X POST http://localhost:8080/admin/registration/admin \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Admin",
    "lastName": "User",
    "email": "admin@example.com",
    "userName": "admin"
  }'
```

Check email for password (if email configured) or check database.

**Option 2: Use Existing Account**

If you have existing accounts in the database, use those credentials.

### 5. Verify Everything Works

1. **Backend Test:**
   ```bash
   curl http://localhost:8080/department/all
   ```
   Should return JSON array (may be empty).

2. **Frontend Test:**
   - Open http://localhost:3000
   - You should see login page
   - Try logging in with admin credentials

3. **Integration Test:**
   - Login via frontend
   - Check browser DevTools → Network tab
   - Verify API calls are going to `http://localhost:8080`
   - Verify responses are successful

**📖 For detailed API verification guide, see `API_VERIFICATION_GUIDE.md`**

## Common Issues

### Backend won't start
- **Check MongoDB**: Ensure MongoDB is running
- **Check Port**: Ensure port 8080 is not in use
- **Check Node**: Run `node -v` to verify Node.js 14+
- **Check dependencies**: Run `npm install` in backend directory
- **Check .env**: Verify MongoDB connection string is correct

### Frontend won't start
- **Check Node**: Run `node -v` to verify Node.js 14+
- **Clear cache**: Delete `node_modules` and run `npm install` again
- **Check port**: Ensure port 3000 is not in use

### CORS Errors
- Backend should handle CORS automatically
- Verify backend is running on port 8080
- Check `.env` file has correct API URL

### Can't connect to backend
- Verify backend is running: http://localhost:8080
- Check `.env` file: `REACT_APP_API_BASE_URL=http://localhost:8080`
- Check browser console for errors

## Next Steps

1. Read `PROJECT_DOCUMENTATION.md` for complete documentation
2. Read `API_VERIFICATION_GUIDE.md` to verify integrated APIs
3. Explore the API endpoints (`API_ENDPOINTS_REFERENCE.md`)
4. Create test data (departments, courses, students)
5. Test all features

## Development Workflow

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd website
npm start
```

Both should run simultaneously for development.

## Production Deployment

See `PROJECT_DOCUMENTATION.md` for production deployment instructions.

---

**Need Help?** Check `PROJECT_DOCUMENTATION.md` for detailed troubleshooting.

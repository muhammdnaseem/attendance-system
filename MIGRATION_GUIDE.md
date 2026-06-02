# Migration Guide: Java to Node.js Backend

This guide documents the migration from Java/Spring Boot backend to Node.js/Express backend.

## What Changed

### Backend Technology Stack
- **Before**: Java 8, Spring Boot, Maven
- **After**: Node.js 14+, Express.js, npm

### Project Structure
- **Before**: `API/` directory with Java source files
- **After**: `backend/` directory with Node.js source files

### Database
- **Before**: Spring Data MongoDB
- **After**: Mongoose ODM
- **Database**: Same MongoDB database (no migration needed)

## Key Differences

### 1. Running the Backend

**Before (Java):**
```bash
cd API
mvn clean install
mvn spring-boot:run
```

**After (Node.js):**
```bash
cd backend
npm install
npm run dev
```

### 2. Configuration

**Before (Java):**
- Configuration in `application.properties`
- Located at: `API/src/main/resources/application.properties`

**After (Node.js):**
- Configuration in `.env` file
- Located at: `backend/.env`

### 3. API Endpoints

All API endpoints remain the same! The frontend doesn't need any changes.

### 4. Authentication

- JWT authentication works the same way
- Token format: `Bearer <token>`
- Token expiration: 24 hours (configurable)

## Migration Steps

### Step 1: Stop Java Backend
If the Java backend is running, stop it.

### Step 2: Install Node.js Backend
```bash
cd backend
npm install
```

### Step 3: Configure Environment
Update `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your-secret-key-change-this-in-production
PORT=8080
```

### Step 4: Start Node.js Backend
```bash
npm run dev
```

### Step 5: Verify
- Backend should start on `http://localhost:8080`
- Test login endpoint
- Frontend should connect without issues

## Database Migration

**No database migration needed!**

The Node.js backend uses the same MongoDB database and collections. All existing data will work without any changes.

## API Compatibility

All API endpoints are compatible:
- ✅ Same URL paths
- ✅ Same request/response formats
- ✅ Same authentication mechanism
- ✅ Same error responses

## What's New

### Advantages of Node.js Backend

1. **Faster Development**: JavaScript ecosystem
2. **Simpler Setup**: No Maven, no Java compilation
3. **Better Performance**: Non-blocking I/O
4. **Easier Deployment**: Single runtime environment
5. **Modern Stack**: Aligns with frontend technology

### Features Maintained

- ✅ JWT Authentication
- ✅ Role-based Authorization (Student, Lecturer, Admin)
- ✅ All CRUD operations
- ✅ Course registration
- ✅ Attendance tracking
- ✅ Schedule management
- ✅ Department management

## Troubleshooting

### Issue: MongoDB Connection Error
**Solution**: Check MongoDB is running and `MONGODB_URI` in `.env` is correct

### Issue: Port Already in Use
**Solution**: Stop Java backend or change PORT in `.env`

### Issue: Module Not Found
**Solution**: Run `npm install` in backend directory

### Issue: JWT Token Invalid
**Solution**: Tokens from Java backend won't work. Users need to login again.

## Rollback Plan

If you need to rollback to Java backend:

1. Stop Node.js backend
2. Start Java backend:
   ```bash
   cd API
   mvn spring-boot:run
   ```
3. Frontend will work immediately (same API endpoints)

## Notes

- The Java backend code is preserved in `API/` directory
- You can run either backend, but not both simultaneously
- Both backends use the same MongoDB database
- Frontend works with both backends without changes

## Support

For issues or questions:
1. Check `backend/README.md` for Node.js backend documentation
2. Check `QUICK_START.md` for setup instructions
3. Check `API_VERIFICATION_GUIDE.md` for API testing

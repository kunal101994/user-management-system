# Complete Setup and Testing Guide

## 🚀 Step-by-Step Setup

### Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js installed (v14 or higher)
- [ ] MongoDB installed and running
- [ ] Postman installed (for API testing)
- [ ] Terminal/Command Prompt access

### Step 1: Verify MongoDB is Running

**Windows:**
```bash
# Check if MongoDB service is running
sc query MongoDB

# If not running, start it
net start MongoDB
```

**macOS/Linux:**
```bash
# Check MongoDB status
sudo systemctl status mongod

# If not running, start it
sudo systemctl start mongod
```

**Verify Connection:**
```bash
mongosh
# Should connect without errors
# Type 'exit' to quit
```

---

### Step 2: Install Dependencies

```bash
# Navigate to project directory
cd bulk-user-management-system

# Install all dependencies
npm install
```

**Expected Output:**
```
added 85 packages, and audited 86 packages in 14s
found 0 vulnerabilities
```

---

### Step 3: Configure Environment

The `.env` file is already configured with default values:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/bulk_user_management
NODE_ENV=development
```

**If you need to change MongoDB connection:**
1. Open `.env` file
2. Update `MONGODB_URI` with your MongoDB connection string
3. Save the file

---

### Step 4: Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# OR Production mode
npm start
```

**Expected Output:**
```
🚀 Server running on port 3000
📍 Environment: development
🔗 API URL: http://localhost:3000
MongoDB Connected: localhost
Database Name: bulk_user_management

📚 Available Endpoints:
   POST http://localhost:3000/api/users/bulk-create
   PUT  http://localhost:3000/api/users/bulk-update
```

**If you see this, the server is running successfully! ✅**

---

## 🧪 Testing the Application

### Test 1: Health Check

**Using Browser:**
1. Open browser
2. Go to: `http://localhost:3000`
3. You should see JSON response with API information

**Using cURL:**
```bash
curl http://localhost:3000
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Bulk User Management System API",
  "version": "1.0.0",
  "endpoints": {
    "bulkCreate": "POST /api/users/bulk-create",
    "bulkUpdate": "PUT /api/users/bulk-update"
  }
}
```

✅ **If you see this, your API is working!**

---

### Test 2: Import Postman Collection

1. Open Postman
2. Click **Import** button
3. Select `Bulk_User_Management.postman_collection.json`
4. Collection will appear in left sidebar

**The collection includes:**
- Health Check
- Bulk Create - Small (10 users)
- Bulk Create - Large (5000+ users)
- Bulk Update - Various scenarios
- Validation error tests
- Duplicate handling tests

---

### Test 3: Small Bulk Create (10 Users)

**In Postman:**
1. Select: `Bulk Create Users - Small (10 users)`
2. Click **Send**

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Bulk user creation completed",
  "data": {
    "insertedCount": 10,
    "totalRequested": 10,
    "duration": "45ms"
  }
}
```

✅ **Success! 10 users created**

---

### Test 4: Verify Users in Database

**Open MongoDB Shell:**
```bash
mongosh
```

**Run these commands:**
```javascript
// Switch to database
use bulk_user_management

// Count users
db.users.countDocuments()
// Should return: 10

// View one user
db.users.findOne()
// Should show user with all fields

// Check indexes
db.users.getIndexes()
// Should show 6 indexes
```

✅ **If you see 10 users and 6 indexes, everything is working!**

---

### Test 5: Generate Large Dataset (5000 Users)

**In a new terminal (keep server running):**
```bash
node utils/generateSampleData.js 5000
```

**Expected Output:**
```
Generating 5000 sample users...
Generated 1000 users...
Generated 2000 users...
Generated 3000 users...
Generated 4000 users...
Generated 5000 users...

✓ Successfully generated 5000 users
📁 Saved to: sample-data.json
📊 File size: 2.45 MB
```

✅ **sample-data.json file created**

---

### Test 6: Bulk Create 5000 Users

**In Postman:**
1. Select: `Bulk Create Users - Large`
2. Click **Body** tab
3. Delete the comment
4. Open `sample-data.json` file
5. Copy entire content
6. Paste into Postman body
7. Click **Send**

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Bulk user creation completed",
  "data": {
    "insertedCount": 5000,
    "totalRequested": 5000,
    "duration": "1234ms"
  }
}
```

✅ **Success! 5000 users created in ~1-2 seconds**

**Verify in MongoDB:**
```javascript
use bulk_user_management
db.users.countDocuments()
// Should return: 5010 (10 from test 3 + 5000 from test 6)
```

---

### Test 7: Bulk Update Users

**In Postman:**
1. Select: `Bulk Update Users - Update by Email`
2. Click **Send**

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Bulk update completed successfully",
  "data": {
    "matchedCount": 2,
    "modifiedCount": 2,
    "totalRequested": 2,
    "duration": "23ms"
  }
}
```

✅ **Users updated successfully**

---

### Test 8: Test Validation Errors

**In Postman:**
1. Select: `Test - Validation Error (Missing Required Field)`
2. Click **Send**

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": ["Phone number is required"]
}
```

✅ **Validation working correctly**

---

### Test 9: Test Duplicate Handling

**In Postman:**
1. Select: `Test - Duplicate Email Error`
2. Click **Send**

**Expected Response (207 Multi-Status):**
```json
{
  "success": "partial",
  "message": "Bulk creation completed with some failures",
  "data": {
    "insertedCount": 1,
    "failedCount": 1,
    "totalRequested": 2,
    "errors": [...]
  }
}
```

✅ **Duplicate handling working correctly**

---

## 📦 Database Export

### Export to BSON Format

**Windows:**
```bash
cd scripts
export-bson.bat
```

**macOS/Linux:**
```bash
cd scripts
chmod +x export-bson.sh
./export-bson.sh
```

**Expected Output:**
```
========================================
MongoDB BSON Export (mongodump)
========================================
Database: bulk_user_management
Output Directory: db_backup

✓ BSON Export Successful!
Location: db_backup\bulk_user_management
```

**Verify:**
- [ ] `db_backup/` folder created
- [ ] `db_backup/bulk_user_management/` folder exists
- [ ] `users.bson` and `users.metadata.json` files present

---

### Export to JSON Format

**Windows:**
```bash
cd scripts
export-json.bat
```

**macOS/Linux:**
```bash
cd scripts
chmod +x export-json.sh
./export-json.sh
```

**Expected Output:**
```
========================================
MongoDB JSON Export (mongoexport)
========================================
Database: bulk_user_management
Collection: users
Output File: users.json

✓ JSON Export Successful!
Location: users.json
```

**Verify:**
- [ ] `users.json` file created in root directory
- [ ] File contains array of user objects
- [ ] File size is reasonable (based on user count)

---

## ✅ Final Verification Checklist

### Server
- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] Health check endpoint works

### Bulk Create
- [ ] Small dataset (10 users) works
- [ ] Large dataset (5000+ users) works
- [ ] Performance is acceptable (<3 seconds)
- [ ] Validation errors are caught
- [ ] Duplicate emails/phones handled gracefully

### Bulk Update
- [ ] Update by email works
- [ ] Update by phone works
- [ ] Update by filter works
- [ ] updatedAt field is updated automatically

### Database
- [ ] 6 indexes created (including _id)
- [ ] Email index is unique
- [ ] Phone index is unique
- [ ] All users stored correctly

### Export
- [ ] BSON export creates db_backup/ folder
- [ ] JSON export creates users.json file
- [ ] Both exports contain all data

---

## 🎉 Success!

If all tests pass, your Bulk User Management System is fully functional and ready for submission!

**What you've accomplished:**
✅ Scalable backend with Node.js + Express + MongoDB
✅ Bulk operations handling 5000+ records
✅ Complete schema validation
✅ Optimized database indexing
✅ Database export in BSON and JSON
✅ Comprehensive API testing

---

## 🐛 Troubleshooting

### Server won't start
- Check if MongoDB is running
- Check if port 3000 is available
- Check .env file configuration

### MongoDB connection error
- Verify MongoDB service is running
- Check MONGODB_URI in .env
- Try connecting with mongosh

### Bulk create fails
- Check request body format (must be array)
- Verify all required fields present
- Check for duplicate emails/phones

### Export scripts fail
- Ensure MongoDB tools are installed
- Check if database has data
- Verify database name is correct

---

## 📚 Next Steps

1. Review all documentation files
2. Test all Postman endpoints
3. Verify database exports
4. Check SUBMISSION_CHECKLIST.md
5. Package project for submission


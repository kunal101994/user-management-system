# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
Make sure MongoDB is running on your system.

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

### Step 3: Start the Server
```bash
npm run dev
```

You should see:
```
🚀 Server running on port 3000
📍 Environment: development
🔗 API URL: http://localhost:3000
```

### Step 4: Test the API

#### Option A: Using Postman
1. Import `Bulk_User_Management.postman_collection.json` into Postman
2. Run the "Health Check" request
3. Run "Bulk Create Users - Small (10 users)"

#### Option B: Using cURL
```bash
# Health Check
curl http://localhost:3000/

# Bulk Create (Small Test)
curl -X POST http://localhost:3000/api/users/bulk-create \
  -H "Content-Type: application/json" \
  -d '[{"fullName":"John Doe","email":"john@example.com","phone":"+1234567890"}]'
```

### Step 5: Generate and Load 5000+ Users

```bash
# Generate sample data
node utils/generateSampleData.js 5000

# This creates sample-data.json file
# Import it using Postman or your preferred API client
```

### Step 6: Export Database

**Windows:**
```bash
cd scripts
export-bson.bat
export-json.bat
```

**macOS/Linux:**
```bash
cd scripts
chmod +x *.sh
./export-bson.sh
./export-json.sh
```

## 📊 Verify Database Indexes

Connect to MongoDB:
```bash
mongosh
```

Run:
```javascript
use bulk_user_management
db.users.getIndexes()
```

You should see 6 indexes including the unique indexes on email and phone.

## ✅ You're All Set!

Your bulk user management system is now ready to handle thousands of users efficiently!


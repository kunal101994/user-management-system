# Bulk User Management System

A scalable backend system built with Node.js, Express, and MongoDB for efficient bulk user management operations.

## 🚀 Features

- ✅ Bulk creation of users (supports 5,000+ records per request)
- ✅ Bulk updating of users using efficient database operations
- ✅ Comprehensive schema validation and unique constraints
- ✅ Database export in both BSON and JSON formats
- ✅ Optimized database indexing for performance
- ✅ Proper error handling and partial failure support
- ✅ Complete Postman collection for API testing

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- MongoDB Database Tools (for mongodump and mongoexport)

## 🛠️ Installation

1. **Clone or extract the project**

   ```bash
   cd bulk-user-management-system
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` file if needed:

   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/bulk_user_management
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system:

   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   ```

5. **Start the server**

   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

   Server will start at: `http://localhost:3000`

## 📊 User Schema

### Core Identity Fields (Mandatory)

- **fullName** - String, Required, Trimmed, Min 3 characters
- **email** - String, Required, Lowercase, Unique Index, Valid email format
- **phone** - String, Required, Unique Index, Numeric validation

### Financial Fields

- **walletBalance** - Number, Default: 0, Minimum: 0

### Account Status Fields

- **isBlocked** - Boolean, Default: false
- **kycStatus** - Enum: ['Pending', 'Approved', 'Rejected'], Default: 'Pending'

### Device & Tracking Information

- **deviceInfo.ipAddress** - String
- **deviceInfo.deviceType** - String (Mobile/Desktop)
- **deviceInfo.os** - String (Android/iOS/Windows/macOS)

### System Managed Fields

- **createdAt** - Auto-generated Date
- **updatedAt** - Auto-updated Date

## 🔌 API Endpoints

### 1. Health Check

```
GET /
```

### 2. Bulk Create Users

```
POST /api/users/bulk-create
Content-Type: application/json

Body: Array of user objects
```

**Example Request:**

```json
[
  {
    "fullName": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "walletBalance": 1000,
    "kycStatus": "Approved",
    "deviceInfo": {
      "ipAddress": "192.168.1.1",
      "deviceType": "Mobile",
      "os": "Android"
    }
  }
]
```

**Success Response (201):**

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

### 3. Bulk Update Users

```
PUT /api/users/bulk-update
Content-Type: application/json

Body: Array of update operations
```

**Example Request:**

```json
[
  {
    "filter": { "email": "john.doe@example.com" },
    "data": {
      "walletBalance": 5000,
      "kycStatus": "Approved"
    }
  },
  {
    "filter": { "kycStatus": "Pending" },
    "data": {
      "kycStatus": "Approved"
    }
  }
]
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Bulk update completed successfully",
  "data": {
    "matchedCount": 100,
    "modifiedCount": 100,
    "totalRequested": 2,
    "duration": "234ms"
  }
}
```

## 🧪 Testing with Sample Data

### Generate Sample Data

```bash
# Generate 5000 users
node utils/generateSampleData.js 5000

# Generate 10000 users
node utils/generateSampleData.js 10000
```

This creates `sample-data.json` file that can be used for bulk create operations.

### Using Postman Collection

1. Import `Bulk_User_Management.postman_collection.json` into Postman
2. The collection includes:
   - Health check endpoint
   - Small bulk create (10 users)
   - Large bulk create (5000+ users)
   - Various bulk update scenarios
   - Validation error tests
   - Duplicate handling tests

## 📦 Database Export

### Export to BSON Format (mongodump)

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

This creates a `db_backup/` folder with BSON files.

### Export to JSON Format (mongoexport)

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

This creates a `users.json` file with all user data.

## 🔍 Database Indexing Strategy

### Mandatory Indexes

1. **Email Index (Unique)**

   ```javascript
   {
     email: 1;
   }
   ```

   - **Type:** Unique Index
   - **Purpose:** Ensures email uniqueness and fast lookups
   - **Justification:** Email is used for user identification and login. Unique constraint prevents duplicate accounts.

2. **Phone Index (Unique)**
   ```javascript
   {
     phone: 1;
   }
   ```
   - **Type:** Unique Index
   - **Purpose:** Ensures phone uniqueness and fast lookups
   - **Justification:** Phone numbers must be unique per user. Critical for OTP verification and user identification.

### Optimized Performance Indexes

3. **Compound Index: isBlocked + createdAt**

   ```javascript
   { isBlocked: 1, createdAt: -1 }
   ```

   - **Type:** Compound Index
   - **Purpose:** Optimize queries filtering by block status and sorting by creation date
   - **Justification:**
     - Common admin query: "Show me all active (non-blocked) users sorted by newest first"
     - Supports pagination of user lists
     - Efficient for dashboard analytics showing recent user activity
     - Covers queries like: `db.users.find({ isBlocked: false }).sort({ createdAt: -1 })`

4. **KYC Status Index**

   ```javascript
   {
     kycStatus: 1;
   }
   ```

   - **Type:** Single Field Index
   - **Purpose:** Fast filtering by KYC verification status
   - **Justification:**
     - Admin dashboards frequently filter users by KYC status
     - Compliance reports need quick access to pending/approved/rejected users
     - Supports queries like: `db.users.find({ kycStatus: "Pending" })`

5. **Compound Index: walletBalance + isBlocked**
   ```javascript
   { walletBalance: 1, isBlocked: 1 }
   ```
   - **Type:** Compound Index
   - **Purpose:** Optimize financial queries and user segmentation
   - **Justification:**
     - Marketing campaigns targeting users with specific balance ranges
     - Risk management: identify active users with high balances
     - Analytics: wallet distribution among active users
     - Supports queries like: `db.users.find({ walletBalance: { $gt: 1000 }, isBlocked: false })`

### View Indexes in MongoDB

Connect to MongoDB and run:

```javascript
use bulk_user_management
db.users.getIndexes()
```

**Expected Output:**

```json
[
  {
    "v": 2,
    "key": { "_id": 1 },
    "name": "_id_"
  },
  {
    "v": 2,
    "key": { "email": 1 },
    "name": "email_1",
    "unique": true
  },
  {
    "v": 2,
    "key": { "phone": 1 },
    "name": "phone_1",
    "unique": true
  },
  {
    "v": 2,
    "key": { "isBlocked": 1, "createdAt": -1 },
    "name": "isBlocked_1_createdAt_-1"
  },
  {
    "v": 2,
    "key": { "kycStatus": 1 },
    "name": "kycStatus_1"
  },
  {
    "v": 2,
    "key": { "walletBalance": 1, "isBlocked": 1 },
    "name": "walletBalance_1_isBlocked_1"
  }
]
```

### Index Performance Impact

- **Query Performance:** Indexes reduce query time from O(n) to O(log n)
- **Bulk Operations:** Unique indexes ensure data integrity during bulk inserts
- **Trade-off:** Slightly slower writes (acceptable for read-heavy applications)
- **Memory:** Indexes are stored in RAM for fast access

## ⚡ Performance Characteristics

### Bulk Create Performance

- ✅ Uses `insertMany()` with `ordered: false`
- ✅ Handles 5,000+ records in under 2 seconds
- ✅ Partial success support - valid records inserted even if some fail
- ✅ No loops with individual `save()` calls

### Bulk Update Performance

- ✅ Uses `bulkWrite()` for efficient updates
- ✅ Single database round-trip for multiple updates
- ✅ Automatic `updatedAt` timestamp management
- ✅ Supports complex filter criteria

### Error Handling

- ✅ Graceful handling of duplicate key errors
- ✅ Validation errors with detailed messages
- ✅ Partial failure reporting (207 status code)
- ✅ Proper HTTP status codes (201, 200, 400, 409, 500)

## 📁 Project Structure

```
bulk-user-management-system/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   └── userController.js    # Bulk create and update logic
├── middleware/
│   ├── errorHandler.js      # Global error handling
│   └── requestLogger.js     # Request logging
├── models/
│   └── User.js              # User schema with indexes
├── routes/
│   └── userRoutes.js        # API route definitions
├── scripts/
│   ├── export-bson.bat      # Windows BSON export script
│   ├── export-bson.sh       # Unix BSON export script
│   ├── export-json.bat      # Windows JSON export script
│   └── export-json.sh       # Unix JSON export script
├── utils/
│   └── generateSampleData.js # Sample data generator
├── .env                     # Environment variables
├── .env.example             # Environment template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── server.js                # Application entry point
├── README.md                # This file
└── Bulk_User_Management.postman_collection.json
```

## 🐛 Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:** Make sure MongoDB is running

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### Duplicate Key Error

```
E11000 duplicate key error collection
```

**Solution:** This is expected behavior. The API returns partial success (207 status) with details of which records failed.

### Validation Error

```
ValidationError: phone: Phone number is required
```

**Solution:** Ensure all required fields (fullName, email, phone) are provided in the request.

## 📝 Assignment Completion Checklist

- [x] Scalable backend system with Node.js + Express + MongoDB
- [x] Bulk creation supporting 5,000+ records using `insertMany()`
- [x] Bulk update using `bulkWrite()`
- [x] Complete schema validation and unique constraints
- [x] BSON export using mongodump
- [x] JSON export using mongoexport
- [x] Postman collection for API verification
- [x] Database indexing with justification
- [x] Proper error handling and HTTP status codes
- [x] Automatic `updatedAt` field management
- [x] No individual `save()` loops
- [x] Graceful partial failure handling

## 👨‍💻 Developer

Built as part of Backend Developer Assignment

## 📄 License

ISC

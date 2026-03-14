# API Testing Guide

## 📋 Test Scenarios

### 1. Health Check Test

**Endpoint:** `GET /`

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

---

### 2. Bulk Create - Success Scenario

**Endpoint:** `POST /api/users/bulk-create`

**Request Body:**
```json
[
  {
    "fullName": "Alice Johnson",
    "email": "alice.johnson@example.com",
    "phone": "+1111111111",
    "walletBalance": 1500,
    "kycStatus": "Approved",
    "deviceInfo": {
      "ipAddress": "192.168.1.10",
      "deviceType": "Mobile",
      "os": "iOS"
    }
  },
  {
    "fullName": "Bob Smith",
    "email": "bob.smith@example.com",
    "phone": "+2222222222",
    "walletBalance": 2500,
    "kycStatus": "Pending"
  }
]
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Bulk user creation completed",
  "data": {
    "insertedCount": 2,
    "totalRequested": 2,
    "duration": "45ms"
  }
}
```

---

### 3. Bulk Create - Validation Error

**Endpoint:** `POST /api/users/bulk-create`

**Request Body (Missing phone):**
```json
[
  {
    "fullName": "Invalid User",
    "email": "invalid@example.com"
  }
]
```

**Expected Response (400):**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": ["Phone number is required"]
}
```

---

### 4. Bulk Create - Duplicate Email

**Endpoint:** `POST /api/users/bulk-create`

**Request Body:**
```json
[
  {
    "fullName": "User One",
    "email": "duplicate@example.com",
    "phone": "+3333333333"
  },
  {
    "fullName": "User Two",
    "email": "duplicate@example.com",
    "phone": "+4444444444"
  }
]
```

**Expected Response (207 - Partial Success):**
```json
{
  "success": "partial",
  "message": "Bulk creation completed with some failures",
  "data": {
    "insertedCount": 1,
    "failedCount": 1,
    "totalRequested": 2,
    "errors": [
      {
        "index": 1,
        "message": "E11000 duplicate key error collection: email"
      }
    ]
  }
}
```

---

### 5. Bulk Create - Large Dataset (5000+ users)

**Endpoint:** `POST /api/users/bulk-create`

**Steps:**
1. Generate sample data: `node utils/generateSampleData.js 5000`
2. Load `sample-data.json` content
3. Send POST request

**Expected Response (201):**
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

**Performance Expectation:** Should complete in under 3 seconds

---

### 6. Bulk Update - Update by Email

**Endpoint:** `PUT /api/users/bulk-update`

**Request Body:**
```json
[
  {
    "filter": { "email": "alice.johnson@example.com" },
    "data": {
      "walletBalance": 5000,
      "kycStatus": "Approved"
    }
  },
  {
    "filter": { "email": "bob.smith@example.com" },
    "data": {
      "isBlocked": true
    }
  }
]
```

**Expected Response (200):**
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

---

### 7. Bulk Update - Update Multiple Users by Filter

**Endpoint:** `PUT /api/users/bulk-update`

**Request Body (Approve all pending KYC):**
```json
[
  {
    "filter": { "kycStatus": "Pending" },
    "data": {
      "kycStatus": "Approved"
    }
  }
]
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Bulk update completed successfully",
  "data": {
    "matchedCount": 150,
    "modifiedCount": 150,
    "totalRequested": 1,
    "duration": "89ms"
  }
}
```

---

## 🧪 Testing Checklist

### Functional Tests
- [ ] Health check returns correct response
- [ ] Bulk create with valid data succeeds
- [ ] Bulk create with 5000+ records succeeds
- [ ] Bulk update by email filter works
- [ ] Bulk update by phone filter works
- [ ] Bulk update with complex filters works

### Validation Tests
- [ ] Missing required field (fullName) returns 400
- [ ] Missing required field (email) returns 400
- [ ] Missing required field (phone) returns 400
- [ ] Invalid email format returns 400
- [ ] Invalid phone format (non-numeric) returns 400
- [ ] fullName less than 3 characters returns 400
- [ ] Negative walletBalance returns 400
- [ ] Invalid kycStatus enum returns 400

### Duplicate Handling Tests
- [ ] Duplicate email returns partial success (207)
- [ ] Duplicate phone returns partial success (207)
- [ ] First record inserted, second fails with duplicate

### Performance Tests
- [ ] 5000 records inserted in under 3 seconds
- [ ] 10000 records inserted in under 5 seconds
- [ ] Bulk update of 1000+ records completes quickly

### Database Tests
- [ ] Indexes are created correctly
- [ ] Email uniqueness is enforced
- [ ] Phone uniqueness is enforced
- [ ] createdAt is auto-generated
- [ ] updatedAt is auto-updated on bulk update

---

## 🔍 Verification Commands

### Check Database Records
```javascript
// Connect to MongoDB
mongosh

// Use database
use bulk_user_management

// Count total users
db.users.countDocuments()

// Find specific user
db.users.findOne({ email: "alice.johnson@example.com" })

// Check indexes
db.users.getIndexes()

// Find blocked users
db.users.find({ isBlocked: true }).count()

// Find users by KYC status
db.users.find({ kycStatus: "Pending" }).count()
```

---

## 📊 Expected Results Summary

| Test Case | Expected Status | Expected Behavior |
|-----------|----------------|-------------------|
| Valid bulk create | 201 | All records inserted |
| Missing required field | 400 | Validation error |
| Duplicate email/phone | 207 | Partial success |
| Large dataset (5000+) | 201 | All inserted in <3s |
| Valid bulk update | 200 | All matched records updated |
| Update non-existent | 200 | matchedCount: 0 |
| Invalid request format | 400 | Error message |


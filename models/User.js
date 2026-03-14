const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Core Identity Fields (Mandatory)
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
    minlength: [3, 'Full name must be at least 3 characters long']
  },
  
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    unique: true,
    trim: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      'Please provide a valid email address'
    ]
  },
  
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true,
    validate: {
      validator: function(v) {
        // Validates numeric phone numbers (allows + and digits)
        return /^[+]?[\d]+$/.test(v);
      },
      message: 'Phone number must contain only numeric characters'
    }
  },
  
  // Financial Fields
  walletBalance: {
    type: Number,
    default: 0,
    min: [0, 'Wallet balance cannot be negative']
  },
  
  // Account Status Fields
  isBlocked: {
    type: Boolean,
    default: false
  },
  
  kycStatus: {
    type: String,
    enum: {
      values: ['Pending', 'Approved', 'Rejected'],
      message: '{VALUE} is not a valid KYC status'
    },
    default: 'Pending'
  },
  
  // Device & Tracking Information
  deviceInfo: {
    ipAddress: {
      type: String,
      trim: true
    },
    deviceType: {
      type: String,
      enum: ['Mobile', 'Desktop', ''],
      default: ''
    },
    os: {
      type: String,
      enum: ['Android', 'iOS', 'Windows', 'macOS', ''],
      default: ''
    }
  }
}, {
  // System Managed Fields
  timestamps: true  // Automatically creates createdAt and updatedAt
});

// ============================================
// INDEXES FOR PERFORMANCE OPTIMIZATION
// ============================================

// Mandatory unique indexes (already defined in schema, but explicitly created)
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ phone: 1 }, { unique: true });

// Optimized compound index for common query patterns
// Justification: Frequently used for filtering blocked users and sorting by creation date
userSchema.index({ isBlocked: 1, createdAt: -1 });

// Additional index for KYC status queries
// Justification: Common to filter users by KYC status for admin dashboards
userSchema.index({ kycStatus: 1 });

// Compound index for wallet balance queries
// Justification: Useful for finding active users with balance for promotions/analytics
userSchema.index({ walletBalance: 1, isBlocked: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;


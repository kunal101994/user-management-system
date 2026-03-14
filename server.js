require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for bulk operations
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(requestLogger);

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Bulk User Management System API',
    version: '1.0.0',
    endpoints: {
      bulkCreate: 'POST /api/users/bulk-create',
      bulkUpdate: 'PUT /api/users/bulk-update'
    }
  });
});

// API Routes
app.use('/api/users', userRoutes);

// Error Handling Middleware (must be last)
app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 API URL: http://localhost:${PORT}`);
  console.log(`\n📚 Available Endpoints:`);
  console.log(`   POST http://localhost:${PORT}/api/users/bulk-create`);
  console.log(`   PUT  http://localhost:${PORT}/api/users/bulk-update\n`);
});

module.exports = app;


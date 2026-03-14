const User = require('../models/User');

/**
 * Bulk Create Users
 * POST /api/users/bulk-create
 * Accepts JSON array and uses insertMany() for efficient bulk insertion
 */
const bulkCreateUsers = async (req, res) => {
  try {
    const users = req.body;

    // Validation: Check if request body is an array
    if (!Array.isArray(users)) {
      return res.status(400).json({
        success: false,
        message: 'Request body must be an array of user objects'
      });
    }

    // Validation: Check minimum records
    if (users.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one user is required'
      });
    }

    // Performance check
    const startTime = Date.now();

    // Use insertMany with ordered: false to continue on errors
    // This allows partial success - valid records are inserted even if some fail
    const result = await User.insertMany(users, {
      ordered: false,
      rawResult: true
    });

    const endTime = Date.now();
    const duration = endTime - startTime;

    return res.status(201).json({
      success: true,
      message: 'Bulk user creation completed',
      data: {
        insertedCount: result.insertedCount,
        totalRequested: users.length,
        duration: `${duration}ms`,
        insertedIds: result.insertedIds
      }
    });

  } catch (error) {
    // Handle duplicate key errors and validation errors
    if (error.name === 'MongoBulkWriteError' || error.code === 11000) {
      const insertedCount = error.result?.nInserted || 0;
      const failedCount = req.body.length - insertedCount;

      return res.status(207).json({
        success: 'partial',
        message: 'Bulk creation completed with some failures',
        data: {
          insertedCount,
          failedCount,
          totalRequested: req.body.length,
          errors: error.writeErrors?.map(err => ({
            index: err.index,
            message: err.errmsg
          })) || []
        }
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }

    // Generic error handler
    console.error('Bulk create error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error during bulk creation',
      error: error.message
    });
  }
};

/**
 * Bulk Update Users
 * PUT /api/users/bulk-update
 * Accepts JSON array and uses bulkWrite() for efficient bulk updates
 */
const bulkUpdateUsers = async (req, res) => {
  try {
    const updates = req.body;

    // Validation: Check if request body is an array
    if (!Array.isArray(updates)) {
      return res.status(400).json({
        success: false,
        message: 'Request body must be an array of update objects'
      });
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one update operation is required'
      });
    }

    // Performance check
    const startTime = Date.now();

    // Transform updates into bulkWrite operations
    const bulkOps = updates.map(update => {
      const { filter, data } = update;

      if (!filter || !data) {
        throw new Error('Each update must have "filter" and "data" properties');
      }

      return {
        updateOne: {
          filter: filter,
          update: {
            $set: {
              ...data,
              updatedAt: new Date() // Explicitly update timestamp
            }
          },
          upsert: false // Don't create new documents
        }
      };
    });

    // Execute bulkWrite operation
    const result = await User.bulkWrite(bulkOps, { ordered: false });

    const endTime = Date.now();
    const duration = endTime - startTime;

    return res.status(200).json({
      success: true,
      message: 'Bulk update completed successfully',
      data: {
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount,
        totalRequested: updates.length,
        duration: `${duration}ms`
      }
    });

  } catch (error) {
    console.error('Bulk update error:', error);

    // Handle validation errors
    if (error.message.includes('filter') || error.message.includes('data')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Internal server error during bulk update',
      error: error.message
    });
  }
};

module.exports = {
  bulkCreateUsers,
  bulkUpdateUsers
};


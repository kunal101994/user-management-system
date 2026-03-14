const express = require('express');
const router = express.Router();
const { bulkCreateUsers, bulkUpdateUsers } = require('../controllers/userController');

/**
 * @route   POST /api/users/bulk-create
 * @desc    Bulk create users using insertMany()
 * @access  Public
 */
router.post('/bulk-create', bulkCreateUsers);

/**
 * @route   PUT /api/users/bulk-update
 * @desc    Bulk update users using bulkWrite()
 * @access  Public
 */
router.put('/bulk-update', bulkUpdateUsers);

module.exports = router;


const express = require('express');
const router = express.Router();
const { registerUser, loginUser,getMe } = require('../controllers/usersController');
const { protect } = require('../middleware/authMiddleware');


// Register a new user
router.post('/register', registerUser);

// Login a user
router.post('/login', loginUser);

// Get user data
router.get('/me', protect, getMe);

module.exports = router;
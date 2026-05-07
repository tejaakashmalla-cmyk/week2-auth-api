// ================================================================
// FILE: routes/authRoutes.js
// PURPOSE: Defines the 3 authentication routes.
//          - /register  → public
//          - /login     → public
//          - /profile   → protected (requires JWT)
// ================================================================

const express = require('express');
const router = express.Router();

// Import controller functions
const { registerUser, loginUser, getProfile } = require('../controllers/authController');

// Import the protect middleware for the protected route
const protect = require('../middleware/authMiddleware');

// POST /api/auth/register  →  Create a new user account
router.post('/register', registerUser);

// POST /api/auth/login     →  Login and receive a JWT token
router.post('/login', loginUser);

// GET  /api/auth/profile   →  Protected — must send JWT token
//      protect runs FIRST, then getProfile runs if token is valid
router.get('/profile', protect, getProfile);

module.exports = router;

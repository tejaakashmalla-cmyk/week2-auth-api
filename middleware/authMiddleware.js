// ================================================================
// FILE: middleware/authMiddleware.js
// PURPOSE: Protects routes that require a logged-in user.
//          Checks the Authorization header for a valid JWT token.
//          If valid → allows the request through.
//          If invalid/missing → blocks with 401 Unauthorized.
// ================================================================

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    // ── Step 1: Check if Authorization header exists ──────────
    // Token must be sent as: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
      });
    }

    // ── Step 2: Extract the token ─────────────────────────────
    // authHeader looks like "Bearer eyJhbGciOi..."
    // .split(' ')[1] gives us just the token part
    const token = authHeader.split(' ')[1];

    // ── Step 3: Verify the token ──────────────────────────────
    // jwt.verify() decodes the token using our JWT_SECRET
    // If the token is expired or tampered with, it throws an error
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ── Step 4: Find the user from the decoded token ──────────
    // decoded.id was set when we created the token during login
    // .select('-password') means: get the user but exclude password
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found. Token is invalid.',
      });
    }

    // ── Step 5: Attach user to request and continue ───────────
    // req.user is now available in any protected route handler
    req.user = user;
    next(); // move on to the actual route handler

  } catch (error) {
    // Handles expired or malformed tokens
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token. Please log in again.',
    });
  }
};

module.exports = protect;

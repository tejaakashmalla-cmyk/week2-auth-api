// ================================================================
// FILE: controllers/authController.js
// PURPOSE: Handles the business logic for all auth routes.
//          - registerUser  → creates a new user account
//          - loginUser     → logs in and returns a JWT token
//          - getProfile    → returns the logged-in user's data
// ================================================================

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ── HELPER: Generate JWT Token ────────────────────────────────
// Extracted as a helper function so both register and login
// can reuse the same token generation logic.
// payload: { id } — we store the user's MongoDB _id inside the token
// expiresIn: '7d' — token expires in 7 days
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// ================================================================
// CONTROLLER 1: registerUser
// Route:  POST /api/auth/register
// Access: Public (anyone can register)
// ================================================================
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ── Validate: all fields required ────────────────────────
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password',
      });
    }

    // ── Validate: minimum password length ────────────────────
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters',
      });
    }

    // ── Check: does a user with this email already exist? ─────
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists',
      });
    }

    // ── Hash the password ─────────────────────────────────────
    // bcrypt.genSalt(10) creates a "salt" — random data added before hashing
    // Higher number = more secure but slower. 10 is the standard.
    const salt = await bcrypt.genSalt(10);

    // bcrypt.hash() combines the plain password + salt and hashes it
    // Result looks like: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
    const hashedPassword = await bcrypt.hash(password, salt);

    // ── Create and save the user ──────────────────────────────
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // NEVER save plain text password
    });

    // ── Generate JWT token ────────────────────────────────────
    const token = generateToken(user._id);

    // ── Send success response ─────────────────────────────────
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        token: token,
      },
    });

  } catch (error) {
    // Handle MongoDB duplicate key error (email already exists at DB level)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message,
    });
  }
};

// ================================================================
// CONTROLLER 2: loginUser
// Route:  POST /api/auth/login
// Access: Public (anyone can attempt to log in)
// ================================================================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ── Validate: both fields are required ────────────────────
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // ── Find the user by email ────────────────────────────────
    const user = await User.findOne({ email });

    // If no user found, return generic error (don't reveal which field is wrong)
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // ── Compare the entered password with the stored hash ─────
    // bcrypt.compare() hashes the entered password the same way
    // and checks if it matches — returns true or false
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // ── Generate JWT token ────────────────────────────────────
    const token = generateToken(user._id);

    // ── Send success response ─────────────────────────────────
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        token: token,         // client stores this and sends it with future requests
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

// ================================================================
// CONTROLLER 3: getProfile
// Route:  GET /api/auth/profile
// Access: PROTECTED — requires valid JWT token in header
//         authMiddleware runs first and sets req.user
// ================================================================
const getProfile = async (req, res) => {
  try {
    // req.user was set by authMiddleware.js after token verification
    // It already has the user object (without password)
    const user = req.user;

    res.status(200).json({
      success: true,
      message: 'Profile fetched successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching profile',
      error: error.message,
    });
  }
};

module.exports = { registerUser, loginUser, getProfile };

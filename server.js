// ================================================================
// FILE: server.js
// PURPOSE: Main entry point of the app.
//          Loads env variables, connects to MongoDB,
//          registers middleware and routes, starts the server.
// ================================================================

// Load .env variables FIRST — before any other imports
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

// Connect to MongoDB Atlas
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// ── MIDDLEWARE ────────────────────────────────────────────────
// Parses incoming JSON request bodies (required for POST routes)
app.use(express.json());

// ── ROUTES ────────────────────────────────────────────────────
// All auth routes are prefixed with /api/auth
// So /register becomes → /api/auth/register
app.use('/api/auth', authRoutes);

// ── ROOT ROUTE ────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Auth API is running!',
    routes: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      profile: 'GET  /api/auth/profile  (protected)',
    },
  });
});

// ── START SERVER ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

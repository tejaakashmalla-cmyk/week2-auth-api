// =============================================================
// FILE: server.js
// PURPOSE: Main entry point. Loads environment variables,
//          connects to MongoDB, then starts the Express server.
// =============================================================

// IMPORTANT: dotenv must be loaded FIRST before anything else
// It reads the .env file and makes values available via process.env
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const connectDB = require('./config/db');
const postRoutes = require('./routes/postRoutes');

// Connect to MongoDB before starting the server
connectDB();

// Create Express app
const app = express();

// Read port from .env (defaults to 5000 if not set)
const PORT = process.env.PORT || 5000;

// =============================================================
// MIDDLEWARE
// express.json() parses incoming JSON request bodies
// Required for POST and PUT routes to read req.body
// =============================================================
app.use(express.json());

// =============================================================
// ROUTES
// All /posts routes are handled by postRoutes
// =============================================================
app.use('/posts', postRoutes);

// Root route — quick health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Blog API v2 is running with MongoDB!',
  });
});

// =============================================================
// START SERVER
// =============================================================
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

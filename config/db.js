// =============================================================
// FILE: config/db.js
// PURPOSE: Handles the MongoDB database connection using Mongoose.
//          This function is called once when the server starts.
// =============================================================

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // mongoose.connect() connects to the MongoDB database
    // process.env.MONGO_URI reads the connection string from .env
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // If connection is successful, log the host name
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, log the error and exit the process
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1); // 1 means exit with failure
  }
};

module.exports = connectDB;

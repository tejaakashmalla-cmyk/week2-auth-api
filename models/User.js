// ================================================================
// FILE: models/User.js
// PURPOSE: Defines the User schema for MongoDB.
//          Every registered user will follow this structure.
// ================================================================

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // Full name of the user
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },

    // Email — must be unique, no two users share an email
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,              // MongoDB enforces no duplicate emails
      trim: true,
      lowercase: true,           // always stored as lowercase
    },

    // Password — will be stored as a hashed string (never plain text)
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
  },
  {
    timestamps: true,            // adds createdAt and updatedAt automatically
  }
);

const User = mongoose.model('User', userSchema);

module.exports = User;

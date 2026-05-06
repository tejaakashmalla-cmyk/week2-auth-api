// =============================================================
// FILE: models/Post.js
// PURPOSE: Defines the structure (schema) of a blog post
//          in MongoDB using Mongoose.
//          Think of this as the blueprint for every post document.
// =============================================================

const mongoose = require('mongoose');

// =============================================================
// SCHEMA
// A schema defines the fields, their types, and rules.
// Mongoose uses this to validate data before saving to MongoDB.
// =============================================================
const postSchema = new mongoose.Schema(
  {
    // Title of the blog post — required string
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true, // removes extra spaces from start and end
    },

    // Main content of the blog post — required string
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },

    // Author name — required string
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
    },
  },
  {
    // timestamps: true automatically adds two fields:
    // createdAt → when the post was created
    // updatedAt → when the post was last updated
    timestamps: true,
  }
);

// =============================================================
// MODEL
// A model is created from the schema.
// 'Post' will map to a 'posts' collection in MongoDB.
// We use this model in the controller to do CRUD operations.
// =============================================================
const Post = mongoose.model('Post', postSchema);

module.exports = Post;

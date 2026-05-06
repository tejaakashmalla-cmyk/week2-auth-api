// =============================================================
// FILE: routes/postRoutes.js
// PURPOSE: Defines all API routes for blog posts.
//          This file is unchanged in structure from Task 1 —
//          only the controllers behind it are now async + MongoDB.
// =============================================================

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');

// GET    /posts        → fetch all posts
router.get('/', getAllPosts);

// POST   /posts        → create a new post
router.post('/', createPost);

// PUT    /posts/:id    → update a post by MongoDB _id
router.put('/:id', updatePost);

// DELETE /posts/:id    → delete a post by MongoDB _id
router.delete('/:id', deletePost);

module.exports = router;

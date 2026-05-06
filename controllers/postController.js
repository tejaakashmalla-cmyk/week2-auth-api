// =============================================================
// FILE: controllers/postController.js
// PURPOSE: Contains the logic for all 4 CRUD operations.
//          Now uses MongoDB via Mongoose instead of an array.
//          All functions use async/await with try/catch.
// =============================================================

// Import the Post model — we use this to talk to MongoDB
const Post = require('../models/Post');

// =============================================================
// CONTROLLER 1: getAllPosts
// Route:   GET /posts
// Action:  Fetches ALL posts from the MongoDB 'posts' collection
// =============================================================
const getAllPosts = async (req, res) => {
  try {
    // Post.find() returns all documents in the posts collection
    // -1 in sort means newest post comes first
    const posts = await Post.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'All blog posts fetched successfully',
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching posts',
      error: error.message,
    });
  }
};

// =============================================================
// CONTROLLER 2: createPost
// Route:   POST /posts
// Action:  Creates a new blog post and saves it to MongoDB
// =============================================================
const createPost = async (req, res) => {
  try {
    // Destructure fields from the request body
    const { title, content, author } = req.body;

    // Validate: ensure all required fields are present
    if (!title || !content || !author) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, content, and author',
      });
    }

    // Create a new Post document using the model
    // Post.create() both creates AND saves to MongoDB in one step
    const newPost = await Post.create({ title, content, author });

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: newPost,
    });
  } catch (error) {
    // Handle Mongoose validation errors (e.g. missing required field)
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating post',
      error: error.message,
    });
  }
};

// =============================================================
// CONTROLLER 3: updatePost
// Route:   PUT /posts/:id
// Action:  Finds a post by its MongoDB _id and updates it
// =============================================================
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, author } = req.body;

    // findByIdAndUpdate() finds the post and updates it in one step
    // { new: true }       → returns the UPDATED post, not the old one
    // { runValidators: true } → runs schema validation on the update
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content, author },
      { new: true, runValidators: true }
    );

    // If no post found with that id, return 404
    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: `No post found with id ${id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog post updated successfully',
      data: updatedPost,
    });
  } catch (error) {
    // Handle invalid MongoDB ID format (e.g. /posts/abc123invalid)
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID format',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while updating post',
      error: error.message,
    });
  }
};

// =============================================================
// CONTROLLER 4: deletePost
// Route:   DELETE /posts/:id
// Action:  Finds a post by MongoDB _id and deletes it
// =============================================================
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    // findByIdAndDelete() finds and removes the document in one step
    const deletedPost = await Post.findByIdAndDelete(id);

    // If no post found with that id, return 404
    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: `No post found with id ${id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
      data: deletedPost,
    });
  } catch (error) {
    // Handle invalid MongoDB ID format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID format',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while deleting post',
      error: error.message,
    });
  }
};

// Export all four controller functions
module.exports = {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
};

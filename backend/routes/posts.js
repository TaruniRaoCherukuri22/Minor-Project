const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// Get all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Post.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new job
router.post("/", async (req, res) => {
  try {
    const job = new Post(req.body);
    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

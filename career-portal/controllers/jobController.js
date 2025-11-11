const Job = require('../models/Job');

// Create job (employer only)
exports.createJob = async (req, res) => {
  const { title, description, skills } = req.body;
  try {
    const job = await Job.create({
      title, description, skills,
      employer: req.user._id
    });
    res.status(201).json(job);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message:'Server error' });
  }
};

// List jobs (any user)
exports.listJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate('employer','name email');
    res.json(jobs);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message:'Server error' });
  }
};

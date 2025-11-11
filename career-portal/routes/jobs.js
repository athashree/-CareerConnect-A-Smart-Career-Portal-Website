const express = require('express');
const { createJob, listJobs } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
  .get(listJobs)
  .post(protect, createJob);

module.exports = router;

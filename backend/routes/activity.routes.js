const express = require("express");
const router = express.Router();

const { getActivities, getActivityStats } = require("../controllers/activity.controller");
const { protect } = require("../middleware/auth.middleware");

// All activity routes require authentication
router.use(protect);

// GET /api/activity
router.get("/", getActivities);
router.get("/stats", getActivityStats);

module.exports = router;
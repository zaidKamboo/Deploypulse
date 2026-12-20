const express = require("express");
const router = express.Router();

const {
    getAnalyticsOverview,
    getDeploymentTrends,
    getEnvironmentAnalytics,
    getIncidentAnalytics,
    getProjectPerformance,
    getRecentFailures,
} = require("../controllers/analytics.controller");

const { protect } = require("../middleware/auth.middleware");

// Analytics Overview
router.get("/overview", protect, getAnalyticsOverview);

// Deployment Trends
router.get("/deployments", protect, getDeploymentTrends);

// Environment Analytics
router.get("/environments", protect, getEnvironmentAnalytics);

// Incident Analytics
router.get("/incidents", protect, getIncidentAnalytics);

// Project Performance
router.get("/projects", protect, getProjectPerformance);

// Recent Failed Deployments
router.get("/failures", protect, getRecentFailures);

module.exports = router;
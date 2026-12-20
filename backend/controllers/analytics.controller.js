const mongoose = require("mongoose");

const Deployment = require("../models/Deployment");
const Incident = require("../models/Incident");
const Project = require("../models/Project");

// ============================================
// COMMON HELPER: DATE RANGE
// ============================================

const ANALYTICS_TIMEZONE = "Asia/Kolkata";

// Get current date in India timezone as YYYY-MM-DD
const getCurrentDateInIST = () => {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: ANALYTICS_TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(new Date());

    const values = Object.fromEntries(
        parts.map(({ type, value }) => [type, value])
    );

    return `${values.year}-${values.month}-${values.day}`;
};

// Add calendar days without depending on server timezone
const addCalendarDays = (dateString, days) => {
    const [year, month, day] = dateString.split("-").map(Number);

    const date = new Date(Date.UTC(year, month - 1, day + days));

    return date.toISOString().slice(0, 10);
};

// Convert an IST calendar date to its UTC starting instant
const getISTDateStart = (dateString) => {
    const [year, month, day] = dateString.split("-").map(Number);

    // IST is UTC +05:30
    return new Date(
        Date.UTC(year, month - 1, day) - (5 * 60 + 30) * 60 * 1000
    );
};

// Returns an exclusive end boundary
const getDateRange = (query) => {
    const {
        range = "30d",
        startDate,
        endDate,
    } = query;

    const days = {
        "7d": 7,
        "30d": 30,
        "90d": 90,
    };

    let startDateKey;
    let endDateKey;

    if (startDate || endDate) {
        if (!startDate || !endDate) {
            throw new Error(
                "Both startDate and endDate are required"
            );
        }

        const isValidDate = (value) => {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                return false;
            }

            const [year, month, day] = value.split("-").map(Number);

            const date = new Date(
                Date.UTC(year, month - 1, day)
            );

            return date.toISOString().slice(0, 10) === value;
        };

        if (!isValidDate(startDate) || !isValidDate(endDate)) {
            throw new Error("Invalid date format. Use YYYY-MM-DD");
        }

        if (startDate > endDate) {
            throw new Error(
                "Start date cannot be after end date"
            );
        }

        const today = getCurrentDateInIST();

        if (endDate > today) {
            throw new Error(
                "End date cannot be in the future"
            );
        }

        startDateKey = startDate;
        endDateKey = addCalendarDays(endDate, 1);
    } else {
        const selectedDays = days[range];

        if (!selectedDays) {
            throw new Error(
                "Invalid range. Use 7d, 30d or 90d"
            );
        }

        const today = getCurrentDateInIST();

        startDateKey = addCalendarDays(
            today,
            -(selectedDays - 1)
        );

        endDateKey = addCalendarDays(today, 1);
    }

    return {
        start: getISTDateStart(startDateKey),
        end: getISTDateStart(endDateKey),
        startDateKey,
        endDateKey,
    };
};

// ============================================
// COMMON HELPER: USER PROJECT IDS
// ============================================

const getUserProjectIds = async (userId) => {
    const projects = await Project.find({
        owner: userId,
    }).select("_id name environment");

    return projects;
};

// ============================================
// 1. ANALYTICS OVERVIEW
// GET /api/analytics/overview
// ============================================

const getAnalyticsOverview = async (req, res) => {
    try {
        const { start, end } = getDateRange(req.query);

        const projects = await getUserProjectIds(req.user._id);

        const projectIds = projects.map((project) => project._id);

        if (!projectIds.length) {
            return res.status(200).json({
                success: true,
                data: {
                    totalDeployments: 0,
                    successfulDeployments: 0,
                    failedDeployments: 0,
                    pendingDeployments: 0,
                    successRate: 0,
                    totalIncidents: 0,
                    activeIncidents: 0,
                    resolvedIncidents: 0,
                },
            });
        }

        const [
            deploymentStats,
            incidentStats,
        ] = await Promise.all([
            Deployment.aggregate([
                {
                    $match: {
                        project: { $in: projectIds },
                        deployedAt: {
                            $gte: start,
                            $lte: end,
                        },
                    },
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: 1 },
                        successful: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$status", "success"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                        failed: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$status", "failed"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                        pending: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$status", "pending"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                    },
                },
            ]),

            Incident.aggregate([
                {
                    $match: {
                        project: { $in: projectIds },
                        createdAt: {
                            $gte: start,
                            $lte: end,
                        },
                    },
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: 1 },
                        active: {
                            $sum: {
                                $cond: [
                                    { $ne: ["$status", "resolved"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                        resolved: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$status", "resolved"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                    },
                },
            ]),
        ]);

        const deployments = deploymentStats[0] || {};
        const incidents = incidentStats[0] || {};

        const totalDeployments = deployments.total || 0;
        const successfulDeployments = deployments.successful || 0;

        const successRate = totalDeployments
            ? Number(
                (
                    (successfulDeployments / totalDeployments) * 100
                ).toFixed(2)
            )
            : 0;

        return res.status(200).json({
            success: true,
            data: {
                totalDeployments,
                successfulDeployments,
                failedDeployments: deployments.failed || 0,
                pendingDeployments: deployments.pending || 0,
                successRate,

                totalIncidents: incidents.total || 0,
                activeIncidents: incidents.active || 0,
                resolvedIncidents: incidents.resolved || 0,
            },
        });
    } catch (error) {
        console.error("Analytics overview error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to fetch analytics overview",
        });
    }
};

// ============================================
// 2. DEPLOYMENT TRENDS
// GET /api/analytics/deployments
// ============================================

const getDeploymentTrends = async (req, res) => {
    try {
        const {
            start,
            end,
            startDateKey,
            endDateKey,
        } = getDateRange(req.query);

        const projects = await getUserProjectIds(req.user._id);

        const projectIds = projects.map((project) => project._id);

        if (!projectIds.length) {
            return res.status(200).json({
                success: true,
                data: [],
            });
        }

        const results = await Deployment.aggregate([
            {
                $match: {
                    project: { $in: projectIds },
                    deployedAt: {
                        $gte: start,
                        $lt: end,
                    },
                },
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$deployedAt",
                            timezone: ANALYTICS_TIMEZONE,
                        },
                    },

                    success: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "success"] },
                                1,
                                0,
                            ],
                        },
                    },

                    failed: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "failed"] },
                                1,
                                0,
                            ],
                        },
                    },

                    pending: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "pending"] },
                                1,
                                0,
                            ],
                        },
                    },

                    total: { $sum: 1 },
                },
            },
            {
                $sort: { _id: 1 },
            },
        ]);

        const dailyData = new Map(
            results.map((item) => [item._id, item])
        );

        const data = [];

        let currentDate = startDateKey;

        // End date is exclusive
        while (currentDate < endDateKey) {
            const existing = dailyData.get(currentDate);

            data.push({
                date: currentDate,
                success: existing?.success || 0,
                failed: existing?.failed || 0,
                pending: existing?.pending || 0,
                total: existing?.total || 0,
            });

            currentDate = addCalendarDays(currentDate, 1);
        }

        return res.status(200).json({
            success: true,
            data,
        });

    } catch (error) {
        console.error("Deployment trends error:", error);

        return res.status(400).json({
            success: false,
            message:
                error.message || "Failed to fetch deployment trends",
        });
    }
};

// ============================================
// 3. ENVIRONMENT ANALYTICS
// GET /api/analytics/environments
// ============================================

const getEnvironmentAnalytics = async (req, res) => {
    try {
        const { start, end } = getDateRange(req.query);

        const projects = await getUserProjectIds(req.user._id);

        const projectIds = projects.map((project) => project._id);

        if (!projectIds.length) {
            return res.status(200).json({
                success: true,
                data: [],
            });
        }

        const data = await Deployment.aggregate([
            {
                $match: {
                    project: { $in: projectIds },
                    deployedAt: {
                        $gte: start,
                        $lte: end,
                    },
                },
            },
            {
                $group: {
                    _id: "$environment",

                    total: { $sum: 1 },

                    successful: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "success"] },
                                1,
                                0,
                            ],
                        },
                    },

                    failed: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "failed"] },
                                1,
                                0,
                            ],
                        },
                    },

                    pending: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "pending"] },
                                1,
                                0,
                            ],
                        },
                    },
                },
            },
            {
                $sort: {
                    _id: 1,
                },
            },
        ]);

        return res.status(200).json({
            success: true,
            data: data.map((item) => ({
                environment: item._id,
                total: item.total,
                successful: item.successful,
                failed: item.failed,
                pending: item.pending,
            })),
        });
    } catch (error) {
        console.error("Environment analytics error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to fetch environment analytics",
        });
    }
};

// ============================================
// 4. INCIDENT ANALYTICS
// GET /api/analytics/incidents
// ============================================

const getIncidentAnalytics = async (req, res) => {
    try {
        const { start, end } = getDateRange(req.query);

        const projects = await getUserProjectIds(req.user._id);

        const projectIds = projects.map((project) => project._id);

        if (!projectIds.length) {
            return res.status(200).json({
                success: true,
                data: {
                    status: {
                        open: 0,
                        investigating: 0,
                        resolved: 0,
                    },
                    severity: {
                        low: 0,
                        medium: 0,
                        high: 0,
                        critical: 0,
                    },
                },
            });
        }

        const [statusResults, severityResults] = await Promise.all([
            Incident.aggregate([
                {
                    $match: {
                        project: { $in: projectIds },
                        createdAt: {
                            $gte: start,
                            $lte: end,
                        },
                    },
                },
                {
                    $group: {
                        _id: "$status",
                        count: { $sum: 1 },
                    },
                },
            ]),

            Incident.aggregate([
                {
                    $match: {
                        project: { $in: projectIds },
                        createdAt: {
                            $gte: start,
                            $lte: end,
                        },
                    },
                },
                {
                    $group: {
                        _id: "$severity",
                        count: { $sum: 1 },
                    },
                },
            ]),
        ]);

        const status = {
            open: 0,
            investigating: 0,
            resolved: 0,
        };

        const severity = {
            low: 0,
            medium: 0,
            high: 0,
            critical: 0,
        };

        statusResults.forEach((item) => {
            status[item._id] = item.count;
        });

        severityResults.forEach((item) => {
            severity[item._id] = item.count;
        });

        return res.status(200).json({
            success: true,
            data: {
                status,
                severity,
            },
        });
    } catch (error) {
        console.error("Incident analytics error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to fetch incident analytics",
        });
    }
};

// ============================================
// 5. PROJECT PERFORMANCE
// GET /api/analytics/projects
// ============================================

const getProjectPerformance = async (req, res) => {
    try {
        const { start, end } = getDateRange(req.query);

        const projects = await getUserProjectIds(req.user._id);

        const projectIds = projects.map((project) => project._id);

        if (!projectIds.length) {
            return res.status(200).json({
                success: true,
                data: [],
            });
        }

        const [deploymentResults, incidentResults] = await Promise.all([
            Deployment.aggregate([
                {
                    $match: {
                        project: { $in: projectIds },
                        deployedAt: {
                            $gte: start,
                            $lte: end,
                        },
                    },
                },
                {
                    $group: {
                        _id: "$project",
                        totalDeployments: { $sum: 1 },

                        successfulDeployments: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$status", "success"] },
                                    1,
                                    0,
                                ],
                            },
                        },

                        failedDeployments: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$status", "failed"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                    },
                },
            ]),

            Incident.aggregate([
                {
                    $match: {
                        project: { $in: projectIds },
                        createdAt: {
                            $gte: start,
                            $lte: end,
                        },
                    },
                },
                {
                    $group: {
                        _id: "$project",
                        totalIncidents: { $sum: 1 },

                        activeIncidents: {
                            $sum: {
                                $cond: [
                                    { $ne: ["$status", "resolved"] },
                                    1,
                                    0,
                                ],
                            },
                        },
                    },
                },
            ]),
        ]);

        const deploymentMap = new Map(
            deploymentResults.map((item) => [
                item._id.toString(),
                item,
            ])
        );

        const incidentMap = new Map(
            incidentResults.map((item) => [
                item._id.toString(),
                item,
            ])
        );

        const data = projects.map((project) => {
            const id = project._id.toString();

            const deployment = deploymentMap.get(id) || {};
            const incident = incidentMap.get(id) || {};

            const totalDeployments = deployment.totalDeployments || 0;
            const successfulDeployments =
                deployment.successfulDeployments || 0;

            return {
                projectId: project._id,
                projectName: project.name,
                environment: project.environment,

                totalDeployments,
                successfulDeployments,
                failedDeployments: deployment.failedDeployments || 0,

                successRate: totalDeployments
                    ? Number(
                        (
                            (successfulDeployments / totalDeployments) * 100
                        ).toFixed(2)
                    )
                    : 0,

                totalIncidents: incident.totalIncidents || 0,
                activeIncidents: incident.activeIncidents || 0,
            };
        });

        data.sort(
            (a, b) => b.totalDeployments - a.totalDeployments
        );

        return res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        console.error("Project performance error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to fetch project performance",
        });
    }
};

// ============================================
// 6. RECENT FAILED DEPLOYMENTS
// GET /api/analytics/failures
// ============================================

const getRecentFailures = async (req, res) => {
    try {
        const { start, end } = getDateRange(req.query);

        const projects = await getUserProjectIds(req.user._id);

        const projectIds = projects.map((project) => project._id);

        if (!projectIds.length) {
            return res.status(200).json({
                success: true,
                count: 0,
                data: [],
            });
        }

        const failures = await Deployment.find({
            project: { $in: projectIds },
            status: "failed",
            deployedAt: {
                $gte: start,
                $lte: end,
            },
        })
            .populate("project", "name environment")
            .populate("deployedBy", "name email")
            .sort({
                deployedAt: -1,
                _id: -1,
            })
            .limit(10)
            .lean();

        return res.status(200).json({
            success: true,
            count: failures.length,
            data: failures,
        });
    } catch (error) {
        console.error("Recent failures error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Failed to fetch recent failures",
        });
    }
};

// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
    getAnalyticsOverview,
    getDeploymentTrends,
    getEnvironmentAnalytics,
    getIncidentAnalytics,
    getProjectPerformance,
    getRecentFailures,
};
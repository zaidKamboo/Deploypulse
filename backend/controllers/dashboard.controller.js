const Project = require("../models/Project");
const Deployment = require("../models/Deployment");
const Incident = require("../models/Incident");
const ActivityLog = require("../models/ActivityLog");

const asyncHandler = require("../utils/asyncHandler");

const getDashboardStats = asyncHandler(async (req, res) => {

    const userId = req.user._id;

    // Fetch only project IDs owned by the logged-in user
    const projects = await Project.find({
        owner: userId
    })
        .select("_id")
        .lean();

    const projectIds = projects.map(project => project._id);

    // Return empty dashboard when user has no projects
    if (projectIds.length === 0) {
        return res.status(200).json({
            success: true,
            stats: {
                totalProjects: 0,
                totalDeployments: 0,
                successfulDeployments: 0,
                failedDeployments: 0,
                pendingDeployments: 0,
                activeIncidents: 0,
                resolvedIncidents: 0,
                successRate: 0
            },
            recentDeployments: [],
            recentIncidents: [],
            recentActivities: []
        });
    }

    const projectFilter = {
        project: { $in: projectIds }
    };

    // Execute independent database queries in parallel
    const [
        deploymentStats,
        incidentStats,
        recentDeployments,
        recentIncidents,
        recentActivities
    ] = await Promise.all([

        // Deployment statistics using aggregation
        Deployment.aggregate([
            {
                $match: projectFilter
            },
            {
                $group: {
                    _id: null,

                    totalDeployments: {
                        $sum: 1
                    },

                    successfulDeployments: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "success"] },
                                1,
                                0
                            ]
                        }
                    },

                    failedDeployments: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "failed"] },
                                1,
                                0
                            ]
                        }
                    },

                    pendingDeployments: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "pending"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]),

        // Incident statistics using aggregation
        Incident.aggregate([
            {
                $match: projectFilter
            },
            {
                $group: {
                    _id: null,

                    activeIncidents: {
                        $sum: {
                            $cond: [
                                { $ne: ["$status", "resolved"] },
                                1,
                                0
                            ]
                        }
                    },

                    resolvedIncidents: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "resolved"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]),

        // Latest deployments
        Deployment.find(projectFilter)
            .select(
                "project version environment status deployedBy deployedAt createdAt"
            )
            .populate("project", "name")
            .populate("deployedBy", "name")
            .sort({
                createdAt: -1,
                _id: -1
            })
            .limit(5)
            .lean(),

        // Latest incidents
        Incident.find(projectFilter)
            .select(
                "project title description severity status assignedTo createdBy createdAt resolvedAt"
            )
            .populate("project", "name")
            .populate("assignedTo", "name")
            .populate("createdBy", "name")
            .sort({
                createdAt: -1,
                _id: -1
            })
            .limit(5)
            .lean(),

        // Latest user activities
        ActivityLog.find({
            user: userId
        })
            .select("project action description createdAt")
            .populate("project", "name")
            .sort({
                createdAt: -1,
                _id: -1
            })
            .limit(10)
            .lean()

    ]);

    // Aggregation returns an empty array when no records exist
    const deploymentData = deploymentStats[0] || {
        totalDeployments: 0,
        successfulDeployments: 0,
        failedDeployments: 0,
        pendingDeployments: 0
    };

    const incidentData = incidentStats[0] || {
        activeIncidents: 0,
        resolvedIncidents: 0
    };

    // Calculate deployment success rate
    const successRate = deploymentData.totalDeployments > 0
        ? Number(
            (
                deploymentData.successfulDeployments /
                deploymentData.totalDeployments *
                100
            ).toFixed(2)
        )
        : 0;

    res.status(200).json({
        success: true,

        stats: {
            totalProjects: projects.length,

            totalDeployments: deploymentData.totalDeployments,
            successfulDeployments: deploymentData.successfulDeployments,
            failedDeployments: deploymentData.failedDeployments,
            pendingDeployments: deploymentData.pendingDeployments,

            activeIncidents: incidentData.activeIncidents,
            resolvedIncidents: incidentData.resolvedIncidents,

            successRate
        },

        recentDeployments,
        recentIncidents,
        recentActivities
    });

});

module.exports = {
    getDashboardStats
};
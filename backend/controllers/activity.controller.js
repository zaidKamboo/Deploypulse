const mongoose = require("mongoose");
const ActivityLog = require("../models/ActivityLog");

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

/**
 * @desc    Get authenticated user's activity logs
 * @route   GET /api/activity
 * @access  Private
 */
const getActivities = async (req, res) => {
    try {
        const {
            page = 1,
            limit = DEFAULT_LIMIT,
            project,
            action,
            startDate,
            endDate,
        } = req.query;

        // Validate pagination
        const parsedPage = Number(page);
        const parsedLimit = Number(limit);

        if (
            !Number.isInteger(parsedPage) ||
            parsedPage < 1 ||
            !Number.isInteger(parsedLimit) ||
            parsedLimit < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid pagination parameters.",
            });
        }

        const currentPage = parsedPage;
        const pageSize = Math.min(parsedLimit, MAX_LIMIT);
        const skip = (currentPage - 1) * pageSize;

        // Base query: only authenticated user's activities
        const filter = {
            user: req.user._id,
        };

        // Project filter
        if (project) {
            if (!mongoose.Types.ObjectId.isValid(project)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid project ID.",
                });
            }

            filter.project = project;
        }

        // Action filter
        if (action) {
            const normalizedAction = action.trim();

            if (!normalizedAction || normalizedAction.length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid action filter.",
                });
            }

            filter.action = normalizedAction;
        }

        // Date range validation
        if (startDate || endDate) {
            const dateFilter = {};

            if (startDate) {
                const parsedStartDate = new Date(startDate);

                if (Number.isNaN(parsedStartDate.getTime())) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid start date.",
                    });
                }

                dateFilter.$gte = parsedStartDate;
            }

            if (endDate) {
                const parsedEndDate = new Date(endDate);

                if (Number.isNaN(parsedEndDate.getTime())) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid end date.",
                    });
                }

                dateFilter.$lte = parsedEndDate;
            }

            if (
                dateFilter.$gte &&
                dateFilter.$lte &&
                dateFilter.$gte > dateFilter.$lte
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Start date cannot be after end date.",
                });
            }

            filter.createdAt = dateFilter;
        }

        // Fetch activities and count in parallel
        const [activities, total] = await Promise.all([
            ActivityLog.find(filter)
                .select("user project action description createdAt")
                .populate({
                    path: "user",
                    select: "name email",
                })
                .populate({
                    path: "project",
                    select: "name environment",
                })
                .sort({
                    createdAt: -1,
                    _id: -1,
                })
                .skip(skip)
                .limit(pageSize)
                .lean(),

            ActivityLog.countDocuments(filter),
        ]);

        const totalPages = Math.ceil(total / pageSize);

        return res.status(200).json({
            success: true,
            count: activities.length,
            total,
            page: currentPage,
            limit: pageSize,
            pages: totalPages,
            activities,
        });

    } catch (error) {
        console.error("Get Activities Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch activity logs.",
        });
    }
};

// Get global activity statistics
const getActivityStats = async (req, res) => {
    try {
        const userId = req.user._id;

        // Total activities created by the logged-in user
        const totalActivities = await ActivityLog.countDocuments({
            user: userId,
        });

        // Today's activities
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const startOfTomorrow = new Date(startOfDay);
        startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

        const todayActivities = await ActivityLog.countDocuments({
            user: userId,
            createdAt: {
                $gte: startOfDay,
                $lt: startOfTomorrow,
            },
        });

        // Unique projects involved in user's activities
        const projectsResult = await ActivityLog.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(userId),
                    project: { $ne: null },
                },
            },
            {
                $group: {
                    _id: "$project",
                },
            },
            {
                $count: "total",
            },
        ]);

        const projectsInvolved = projectsResult[0]?.total || 0;

        return res.status(200).json({
            success: true,
            stats: {
                totalActivities,
                todayActivities,
                projectsInvolved,
            },
        });
    } catch (error) {
        console.error("Get activity stats error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch activity statistics",
        });
    }
};

module.exports = {
    getActivities, getActivityStats,
};
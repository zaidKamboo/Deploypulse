const mongoose = require("mongoose");

const Deployment = require("../models/Deployment");
const Project = require("../models/Project");
const ActivityLog = require("../models/ActivityLog");
const asyncHandler = require("../utils/asyncHandler");

const ALLOWED_STATUSES = [
    "pending",
    "success",
    "failed"
];

const ALLOWED_ENVIRONMENTS = [
    "development",
    "staging",
    "production"
];

const ALLOWED_UPDATE_FIELDS = [
    "status",
    "notes"
];

const validateId = (id) => mongoose.isValidObjectId(id);

// CREATE DEPLOYMENT
const createDeployment = asyncHandler(async (req, res) => {
    const {
        project,
        version,
        environment,
        status = "pending",
        notes = ""
    } = req.body || {};

    // Validate required fields
    if (!project || !version || !environment) {
        res.status(400);
        throw new Error("Project, version and environment are required");
    }

    // Validate project ID
    if (!validateId(project)) {
        res.status(400);
        throw new Error("Invalid project ID");
    }

    // Validate field types
    if (
        typeof version !== "string" ||
        !version.trim() ||
        version.trim().length > 100
    ) {
        res.status(400);
        throw new Error("Version must be a valid string (maximum 100 characters)");
    }

    if (typeof environment !== "string") {
        res.status(400);
        throw new Error("Environment must be a string");
    }

    if (!ALLOWED_ENVIRONMENTS.includes(environment)) {
        res.status(400);
        throw new Error("Invalid deployment environment");
    }

    if (!ALLOWED_STATUSES.includes(status)) {
        res.status(400);
        throw new Error("Invalid deployment status");
    }

    if (
        typeof notes !== "string" ||
        notes.length > 2000
    ) {
        res.status(400);
        throw new Error("Notes must be a string with maximum 2000 characters");
    }

    // Verify project ownership
    const existingProject = await Project.findOne({
        _id: project,
        owner: req.user._id
    })
        .select("_id name")
        .lean();

    if (!existingProject) {
        res.status(404);
        throw new Error("Project not found");
    }

    const session = await mongoose.startSession();

    let deployment;

    try {
        await session.withTransaction(async () => {

            const [createdDeployment] = await Deployment.create(
                [{
                    project,
                    version: version.trim(),
                    environment,
                    status,
                    notes: notes.trim(),
                    deployedBy: req.user._id
                }],
                { session }
            );

            deployment = createdDeployment;

            await ActivityLog.create(
                [{
                    user: req.user._id,
                    project,
                    action: "DEPLOYMENT_CREATED",
                    description: `Created deployment ${version.trim()} for ${existingProject.name}`
                }],
                { session }
            );
        });

    } finally {
        await session.endSession();
    }

    res.status(201).json({
        success: true,
        message: "Deployment created successfully",
        deployment
    });

});

// GET DEPLOYMENTS
const getDeployments = asyncHandler(async (req, res) => {

    // Pagination
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);

    if (
        !Number.isSafeInteger(page) ||
        !Number.isSafeInteger(limit) ||
        page < 1 ||
        limit < 1 ||
        limit > 100
    ) {
        res.status(400);
        throw new Error("Invalid pagination parameters");
    }

    const skip = (page - 1) * limit;

    if (!Number.isSafeInteger(skip)) {
        res.status(400);
        throw new Error("Invalid pagination parameters");
    }

    // Validate filters
    const filter = {};

    if (req.query.status) {
        if (!ALLOWED_STATUSES.includes(req.query.status)) {
            res.status(400);
            throw new Error("Invalid deployment status");
        }

        filter.status = req.query.status;
    }

    if (req.query.environment) {
        if (!ALLOWED_ENVIRONMENTS.includes(req.query.environment)) {
            res.status(400);
            throw new Error("Invalid deployment environment");
        }

        filter.environment = req.query.environment;
    }

    // Fetch only IDs of projects owned by the current user
    const userProjects = await Project.find({
        owner: req.user._id
    })
        .select("_id")
        .lean();

    const projectIds = userProjects.map(item => item._id);

    filter.project = { $in: projectIds };

    // Fetch deployments and total count in parallel
    const [deployments, total] = await Promise.all([

        Deployment.find(filter)
            .select("project version environment status notes deployedBy deployedAt createdAt updatedAt")
            .populate("project", "name environment")
            .populate("deployedBy", "name email")
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),

        Deployment.countDocuments(filter)

    ]);

    res.status(200).json({
        success: true,
        count: deployments.length,
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
        deployments
    });

});

// UPDATE DEPLOYMENT
const updateDeployment = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // Validate deployment ID
    if (!validateId(id)) {
        res.status(400);
        throw new Error("Invalid deployment ID");
    }

    // Validate request body
    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
    ) {
        res.status(400);
        throw new Error("Invalid request body");
    }

    // Check allowed fields
    const hasAllowedField = ALLOWED_UPDATE_FIELDS.some(
        field => req.body[field] !== undefined
    );

    if (!hasAllowedField) {
        res.status(400);
        throw new Error("No valid fields provided for update");
    }

    // Validate status
    if (req.body.status !== undefined) {
        if (
            typeof req.body.status !== "string" ||
            !ALLOWED_STATUSES.includes(req.body.status)
        ) {
            res.status(400);
            throw new Error("Invalid deployment status");
        }
    }

    // Validate notes
    if (req.body.notes !== undefined) {
        if (
            typeof req.body.notes !== "string" ||
            req.body.notes.length > 2000
        ) {
            res.status(400);
            throw new Error("Notes must be a string with maximum 2000 characters");
        }
    }

    const session = await mongoose.startSession();

    let updatedDeployment;

    try {
        await session.withTransaction(async () => {

            // Fetch deployment
            const deployment = await Deployment.findById(id)
                .session(session);

            if (!deployment) {
                const error = new Error("Deployment not found");
                error.statusCode = 404;
                throw error;
            }

            // Verify project ownership
            const project = await Project.findOne({
                _id: deployment.project,
                owner: req.user._id
            })
                .select("_id")
                .session(session);

            if (!project) {
                const error = new Error("Deployment not found");
                error.statusCode = 404;
                throw error;
            }

            // Apply allowed updates only
            if (req.body.status !== undefined) {
                deployment.status = req.body.status;
            }

            if (req.body.notes !== undefined) {
                deployment.notes = req.body.notes.trim();
            }

            await deployment.save({ session });

            await ActivityLog.create(
                [{
                    user: req.user._id,
                    project: project._id,
                    action: "DEPLOYMENT_UPDATED",
                    description: `Updated deployment ${deployment.version} to ${deployment.status}`
                }],
                { session }
            );

            updatedDeployment = deployment;
        });

    } finally {
        await session.endSession();
    }

    res.status(200).json({
        success: true,
        message: "Deployment updated successfully",
        deployment: updatedDeployment
    });

});

module.exports = {
    createDeployment,
    getDeployments,
    updateDeployment
};
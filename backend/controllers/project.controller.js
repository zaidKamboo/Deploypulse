const mongoose = require("mongoose");

const Project = require("../models/Project");
const Deployment = require("../models/Deployment");
const Incident = require("../models/Incident");
const ActivityLog = require("../models/ActivityLog");

const asyncHandler = require("../utils/asyncHandler");

const ALLOWED_UPDATE_FIELDS = [
    "name",
    "description",
    "repositoryUrl",
    "environment"
];

// VALIDATION HELPERS

const validateProjectId = (id) => {
    return mongoose.isValidObjectId(id);
};

const validateRepositoryUrl = (url) => {
    if (!url) return true;

    try {
        const parsedUrl = new URL(url);

        return ["http:", "https:"].includes(parsedUrl.protocol);
    } catch {
        return false;
    }

};

// CREATE PROJECT
const createProject = asyncHandler(async (req, res) => {

    const {
        name,
        description,
        repositoryUrl,
        environment
    } = req.body;

    // Validate required fields
    if (
        typeof name !== "string" ||
        !name.trim()
    ) {
        res.status(400);
        throw new Error("Project name is required");
    }

    // Validate optional field types
    if (
        description !== undefined &&
        typeof description !== "string"
    ) {
        res.status(400);
        throw new Error("Description must be a string");
    }

    if (
        repositoryUrl !== undefined &&
        typeof repositoryUrl !== "string"
    ) {
        res.status(400);
        throw new Error("Repository URL must be a string");
    }

    if (
        environment !== undefined &&
        typeof environment !== "string"
    ) {
        res.status(400);
        throw new Error("Environment must be a string");
    }

    // Validate repository URL
    if (
        repositoryUrl &&
        !validateRepositoryUrl(repositoryUrl.trim())
    ) {
        res.status(400);
        throw new Error("Invalid repository URL");
    }

    const normalizedName = name.trim();

    // Transaction: create project and activity log together
    const session = await mongoose.startSession();

    let project;

    try {
        await session.withTransaction(async () => {

            const [createdProject] = await Project.create(
                [{
                    name: normalizedName,
                    description: description?.trim() || "",
                    repositoryUrl: repositoryUrl?.trim() || "",
                    environment,
                    owner: req.user._id
                }],
                { session }
            );

            project = createdProject;

            await ActivityLog.create(
                [{
                    user: req.user._id,
                    project: project._id,
                    action: "PROJECT_CREATED",
                    description: `Created project ${project.name}`
                }],
                { session }
            );
        });

    } finally {
        await session.endSession();
    }

    res.status(201).json({
        success: true,
        message: "Project created successfully",
        project
    });

});

// GET ALL PROJECTS
const getProjects = asyncHandler(async (req, res) => {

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

    const filter = {
        owner: req.user._id
    };

    // Fetch projects and count in parallel
    const [projects, total] = await Promise.all([

        Project.find(filter)
            .select("name description repositoryUrl environment owner createdAt updatedAt")
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),

        Project.countDocuments(filter)

    ]);

    res.status(200).json({
        success: true,
        count: projects.length,
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
        projects
    });

});

// GET SINGLE PROJECT
const getProject = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // Validate ID
    if (!validateProjectId(id)) {
        res.status(400);
        throw new Error("Invalid project ID");
    }

    const project = await Project.findOne({
        _id: id,
        owner: req.user._id
    })
        .select("name description repositoryUrl environment owner createdAt updatedAt")
        .lean();

    if (!project) {
        res.status(404);
        throw new Error("Project not found");
    }

    res.status(200).json({
        success: true,
        project
    });

});

// UPDATE PROJECT
const updateProject = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // Validate ID
    if (!validateProjectId(id)) {
        res.status(400);
        throw new Error("Invalid project ID");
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

    // Validate name
    if (req.body.name !== undefined) {

        if (
            typeof req.body.name !== "string" ||
            !req.body.name.trim()
        ) {
            res.status(400);
            throw new Error("Project name cannot be empty");
        }
    }

    // Validate description
    if (
        req.body.description !== undefined &&
        typeof req.body.description !== "string"
    ) {
        res.status(400);
        throw new Error("Description must be a string");
    }

    // Validate repository URL
    if (req.body.repositoryUrl !== undefined) {

        if (
            typeof req.body.repositoryUrl !== "string" ||
            (
                req.body.repositoryUrl.trim() &&
                !validateRepositoryUrl(req.body.repositoryUrl.trim())
            )
        ) {
            res.status(400);
            throw new Error("Invalid repository URL");
        }
    }

    // Validate environment
    if (
        req.body.environment !== undefined &&
        typeof req.body.environment !== "string"
    ) {
        res.status(400);
        throw new Error("Environment must be a string");
    }

    // Fetch project with ownership verification
    const project = await Project.findOne({
        _id: id,
        owner: req.user._id
    });

    if (!project) {
        res.status(404);
        throw new Error("Project not found");
    }

    // Apply allowed fields only
    ALLOWED_UPDATE_FIELDS.forEach(field => {

        if (req.body[field] !== undefined) {

            project[field] =
                typeof req.body[field] === "string"
                    ? req.body[field].trim()
                    : req.body[field];

        }

    });

    // Transaction: update project and activity log
    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {

            await project.save({ session });

            await ActivityLog.create(
                [{
                    user: req.user._id,
                    project: project._id,
                    action: "PROJECT_UPDATED",
                    description: `Updated project ${project.name}`
                }],
                { session }
            );

        });

    } finally {
        await session.endSession();
    }

    res.status(200).json({
        success: true,
        message: "Project updated successfully",
        project
    });

});

// DELETE PROJECT
const deleteProject = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // Validate ID
    if (!validateProjectId(id)) {
        res.status(400);
        throw new Error("Invalid project ID");
    }

    // Transaction: delete project and associated records
    const session = await mongoose.startSession();

    let deletedProject;

    try {
        await session.withTransaction(async () => {

            // Verify ownership
            const project = await Project.findOne({
                _id: id,
                owner: req.user._id
            }).session(session);

            if (!project) {
                const error = new Error("Project not found");
                error.statusCode = 404;
                throw error;
            }

            deletedProject = project;

            // Delete associated deployments
            await Deployment.deleteMany({
                project: project._id
            }).session(session);

            // Delete associated incidents
            await Incident.deleteMany({
                project: project._id
            }).session(session);

            // Preserve historical activity logs
            // by removing their project reference
            await ActivityLog.updateMany(
                { project: project._id },
                { $set: { project: null } },
                { session }
            );

            // Delete project
            await Project.deleteOne({
                _id: project._id
            }).session(session);

            // Record project deletion
            await ActivityLog.create(
                [{
                    user: req.user._id,
                    project: null,
                    action: "PROJECT_DELETED",
                    description: `Deleted project ${project.name}`
                }],
                { session }
            );

        });

    } finally {
        await session.endSession();
    }

    res.status(200).json({
        success: true,
        message: "Project and associated records deleted successfully"
    });

});

module.exports = {
    createProject,
    getProjects,
    getProject,
    updateProject,
    deleteProject
};
const mongoose = require("mongoose");

const Incident = require("../models/Incident");
const Project = require("../models/Project");
const ActivityLog = require("../models/ActivityLog");
const asyncHandler = require("../utils/asyncHandler");

const ALLOWED_STATUSES = ["open", "investigating", "resolved"];
const ALLOWED_SEVERITIES = ["low", "medium", "high", "critical"];

const ALLOWED_UPDATE_FIELDS = [
    "title",
    "description",
    "severity",
    "status"
];

// CREATE INCIDENT
const createIncident = asyncHandler(async (req, res) => {
    const {
        project,
        title,
        description,
        severity
    } = req.body;

    // Required field validation
    if (!project || !title?.trim() || !description?.trim()) {
        res.status(400);
        throw new Error("Project, title and description are required");
    }

    // ObjectId validation
    if (!mongoose.isValidObjectId(project)) {
        res.status(400);
        throw new Error("Invalid project ID");
    }

    // Severity validation
    if (severity && !ALLOWED_SEVERITIES.includes(severity)) {
        res.status(400);
        throw new Error("Invalid incident severity");
    }

    // Check project ownership without fetching full document
    const existingProject = await Project.exists({
        _id: project,
        owner: req.user._id
    });

    if (!existingProject) {
        res.status(404);
        throw new Error("Project not found");
    }

    // Create incident
    const incident = await Incident.create({
        project,
        title: title.trim(),
        description: description.trim(),
        severity,
        createdBy: req.user._id
    });

    // Activity log
    await ActivityLog.create({
        user: req.user._id,
        project,
        action: "INCIDENT_CREATED",
        description: `Created incident: ${title.trim()}`
    });

    res.status(201).json({
        success: true,
        message: "Incident created successfully",
        incident
    });

});

// GET ALL INCIDENTS
const getIncidents = asyncHandler(async (req, res) => {

    // Pagination
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
        100,
        Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const skip = (page - 1) * limit;

    // Validate filters
    if (
        req.query.status &&
        !ALLOWED_STATUSES.includes(req.query.status)
    ) {
        res.status(400);
        throw new Error("Invalid incident status");
    }

    if (
        req.query.severity &&
        !ALLOWED_SEVERITIES.includes(req.query.severity)
    ) {
        res.status(400);
        throw new Error("Invalid incident severity");
    }

    // Fetch user's project IDs
    const projects = await Project.find({
        owner: req.user._id
    })
        .select("_id")
        .lean();

    const projectIds = projects.map(project => project._id);

    // Build query filter
    const filter = {
        project: { $in: projectIds }
    };

    if (req.query.status) {
        filter.status = req.query.status;
    }

    if (req.query.severity) {
        filter.severity = req.query.severity;
    }

    // Fetch incidents and total count in parallel
    const [incidents, total] = await Promise.all([

        Incident.find(filter)
            .select(
                "project title description severity status assignedTo createdBy resolvedAt createdAt updatedAt"
            )
            .populate("project", "name")
            .populate("createdBy", "name email")
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),

        Incident.countDocuments(filter)

    ]);

    res.status(200).json({
        success: true,
        count: incidents.length,
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
        incidents
    });

});

// UPDATE INCIDENT
const updateIncident = asyncHandler(async (req, res) => {

    const { id } = req.params;

    // Validate incident ID
    if (!mongoose.isValidObjectId(id)) {
        res.status(400);
        throw new Error("Invalid incident ID");
    }

    // Validate that at least one allowed field is provided
    const hasAllowedField = ALLOWED_UPDATE_FIELDS.some(
        field => req.body[field] !== undefined
    );

    if (!hasAllowedField) {
        res.status(400);
        throw new Error("No valid fields provided for update");
    }

    // Validate title
    if (
        req.body.title !== undefined &&
        (typeof req.body.title !== "string" || !req.body.title.trim())
    ) {
        res.status(400);
        throw new Error("Title cannot be empty");
    }

    // Validate description
    if (
        req.body.description !== undefined &&
        (typeof req.body.description !== "string" || !req.body.description.trim())
    ) {
        res.status(400);
        throw new Error("Description cannot be empty");
    }

    // Validate severity
    if (
        req.body.severity !== undefined &&
        !ALLOWED_SEVERITIES.includes(req.body.severity)
    ) {
        res.status(400);
        throw new Error("Invalid incident severity");
    }

    // Validate status
    if (
        req.body.status !== undefined &&
        !ALLOWED_STATUSES.includes(req.body.status)
    ) {
        res.status(400);
        throw new Error("Invalid incident status");
    }

    // Verify ownership and fetch incident in one query
    const userProjects = await Project.find({
        owner: req.user._id
    })
        .select("_id")
        .lean();

    const projectIds = userProjects.map(project => project._id);

    const incident = await Incident.findOne({
        _id: id,
        project: { $in: projectIds }
    });

    if (!incident) {
        res.status(404);
        throw new Error("Incident not found");
    }

    // Apply allowed updates only
    ALLOWED_UPDATE_FIELDS.forEach(field => {
        if (req.body[field] !== undefined) {
            incident[field] =
                typeof req.body[field] === "string"
                    ? req.body[field].trim()
                    : req.body[field];
        }
    });

    // Manage resolvedAt correctly
    if (req.body.status !== undefined) {

        if (
            req.body.status === "resolved" &&
            incident.status === "resolved" &&
            incident.resolvedAt
        ) {
            // Preserve existing resolved timestamp
        } else if (req.body.status === "resolved") {
            incident.resolvedAt = new Date();
        } else {
            incident.resolvedAt = null;
        }
    }

    // Save updated incident
    await incident.save();

    // Create activity log
    await ActivityLog.create({
        user: req.user._id,
        project: incident.project,
        action: "INCIDENT_UPDATED",
        description: `Updated incident: ${incident.title}`
    });

    res.status(200).json({
        success: true,
        message: "Incident updated successfully",
        incident
    });

});

module.exports = {
    createIncident,
    getIncidents,
    updateIncident
};
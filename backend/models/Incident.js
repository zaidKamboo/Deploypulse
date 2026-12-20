const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
    {
        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150
        },

        description: {
            type: String,
            required: true,
            maxlength: 5000
        },

        severity: {
            type: String,
            enum: ["low", "medium", "high", "critical"],
            default: "medium"
        },

        status: {
            type: String,
            enum: ["open", "investigating", "resolved"],
            default: "open"
        },

        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        resolvedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Project-wise status filtering and sorting
incidentSchema.index({
    project: 1,
    status: 1,
    createdAt: -1,
    _id: -1
});

// Project-wise severity filtering and sorting
incidentSchema.index({
    project: 1,
    severity: 1,
    createdAt: -1,
    _id: -1
});

// Recent incidents for dashboard
incidentSchema.index({
    project: 1,
    createdAt: -1,
    _id: -1
});

module.exports = mongoose.model("Incident", incidentSchema);
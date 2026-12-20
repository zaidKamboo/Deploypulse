const mongoose = require("mongoose");

const deploymentSchema = new mongoose.Schema(
    {
        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true
        },


        version: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        environment: {
            type: String,
            enum: ["development", "staging", "production"],
            required: true
        },

        status: {
            type: String,
            enum: ["success", "failed", "pending"],
            default: "pending"
        },

        deployedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        deployedAt: {
            type: Date,
            default: Date.now
        },

        notes: {
            type: String,
            default: "",
            maxlength: 2000
        }
    },
    {
        timestamps: true
    }

);

// Project deployment history
deploymentSchema.index({
    project: 1,
    createdAt: -1,
    _id: -1
});

// Project-wise status filtering
deploymentSchema.index({
    project: 1,
    status: 1,
    createdAt: -1
});

module.exports = mongoose.model("Deployment", deploymentSchema);

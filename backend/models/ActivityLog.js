const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            default: null
        },

        action: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        }
    },
    {
        timestamps: true
    }
);

// User-wise activity history
activityLogSchema.index({
    user: 1,
    createdAt: -1,
    _id: -1
});

// Project-wise activity history
activityLogSchema.index({
    project: 1,
    createdAt: -1,
    _id: -1
});

module.exports = mongoose.model("ActivityLog", activityLogSchema);
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            default: "",
            maxlength: 2000
        },

        repositoryUrl: {
            type: String,
            default: "",
            trim: true,
            maxlength: 500
        },

        environment: {
            type: String,
            enum: ["development", "staging", "production"],
            default: "development"
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Owner-wise project listing with stable pagination
projectSchema.index({
    owner: 1,
    createdAt: -1,
    _id: -1
});

module.exports = mongoose.model("Project", projectSchema);
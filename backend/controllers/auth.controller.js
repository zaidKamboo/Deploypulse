const User = require("../models/User");
const bcrypt = require("bcryptjs");

const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");

// REGISTER
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    // Validate required fields
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        res.status(400);
        throw new Error("Name, email and password are required");
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Validate name
    if (normalizedName.length > 100) {
        res.status(400);
        throw new Error("Name cannot exceed 100 characters");
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        res.status(400);
        throw new Error("Invalid email address");
    }

    if (normalizedEmail.length > 254) {
        res.status(400);
        throw new Error("Email address is too long");
    }

    // Validate password
    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        res.status(400);
        throw new Error("Password must be between 8 characters and 72 bytes");
    }

    // Check existing user (email unique index provides final protection)
    const existingUser = await User.exists({
        email: normalizedEmail
    });

    if (existingUser) {
        res.status(409);
        throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
        name: normalizedName,
        email: normalizedEmail,
        password: hashedPassword
    });

    res.status(201).json({
        success: true,
        message: "Registration successful",
        token: generateToken(user._id),
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });

});

// LOGIN
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Validate input types
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        res.status(400);
        throw new Error("Email and password are required");
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Fetch user with password
    const user = await User.findOne({
        email: normalizedEmail
    }).select("+password");

    // Same response for unknown email and incorrect password
    if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(401);
        throw new Error("Invalid email or password");
    }

    res.status(200).json({
        success: true,
        message: "Login successful",
        token: generateToken(user._id),
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });

});

// GET PROFILE
const getProfile = asyncHandler(async (req, res) => {

    // Return only public user fields
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });

});

// UPDATE PROFILE
const updateProfile = asyncHandler(async (req, res) => {
    const { name, email } = req.body;

    const updates = {};

    // Validate and normalize name
    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            res.status(400);
            throw new Error("Name cannot be empty");
        }

        const normalizedName = name.trim();

        if (normalizedName.length > 100) {
            res.status(400);
            throw new Error("Name cannot exceed 100 characters");
        }

        updates.name = normalizedName;
    }

    // Validate and normalize email
    if (email !== undefined) {
        if (typeof email !== "string" || !email.trim()) {
            res.status(400);
            throw new Error("Email cannot be empty");
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            res.status(400);
            throw new Error("Invalid email address");
        }

        if (normalizedEmail.length > 254) {
            res.status(400);
            throw new Error("Email address is too long");
        }

        updates.email = normalizedEmail;
    }

    // Prevent empty updates
    if (Object.keys(updates).length === 0) {
        res.status(400);
        throw new Error("Please provide name or email to update");
    }

    // Avoid unnecessary database operation
    const hasChanges = Object.entries(updates).some(
        ([key, value]) => req.user[key] !== value
    );

    if (!hasChanges) {
        return res.status(200).json({
            success: true,
            message: "Profile is already up to date",
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                role: req.user.role,
            },
        });
    }

    // Update only the authenticated user's allowed fields
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: updates },
        {
            new: true,
            runValidators: true,
            projection: {
                name: 1,
                email: 1,
                role: 1,
            },
        }
    ).lean();

    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
});
module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile
};
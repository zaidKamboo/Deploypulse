const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401);
        throw new Error("Not authorized. Token missing.");
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        res.status(401);
        throw new Error("Not authorized. Token missing.");
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        res.status(401);

        if (error.name === "TokenExpiredError") {
            throw new Error("Session expired. Please login again.");
        }

        throw new Error("Invalid authentication token.");
    }

    if (!decoded.id) {
        res.status(401);
        throw new Error("Invalid authentication token.");
    }

    const user = await User.findById(decoded.id)
        .select("_id name email role")
        .lean();

    if (!user) {
        res.status(401);
        throw new Error("User no longer exists.");
    }

    req.user = user;

    next();
});

module.exports = { protect };
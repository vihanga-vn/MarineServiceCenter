import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const JWT_SECRET = process.env.JWT_SECRET || "dev_fallback_jwt_secret_change_me";

// Verify JWT and attach full user (without password) to req.user
export const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization || "";
        const [, token] = authHeader.split(" ");

        if (!token) {
            return res.status(401).json({ success: false, message: "Not authorized" });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        // Fetch user to ensure latest role and existence
        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ success: false, message: "User no longer exists" });
        }

        req.user = user;
        req.userId = user._id;
        req.userRole = user.role;

        next();
    } catch (error) {
        console.error("Auth middleware error:", error.message);
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};

// Admin-only middleware
export const admin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        return next();
    }

    return res.status(403).json({ success: false, message: "Admin access required" });
};


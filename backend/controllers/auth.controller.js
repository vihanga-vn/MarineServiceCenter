// auth.controller.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js"; // Keep using default mongoose connection

// Use a fallback JWT secret in development to avoid crashes when env is missing
const JWT_SECRET = process.env.JWT_SECRET || "dev_fallback_jwt_secret_change_me";

const serializeUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role || "user",
    cart: (user.cart || []).map((item) => ({
        productId: item.product,
        quantity: item.quantity,
        name: item.name,
        price: item.price,
        image: item.image,
    })),
});

// =========================
// REGISTER NEW USER
// =========================
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide name, email, and password",
        });
    }

    try {
        // Check if email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists with this email",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        const token = jwt.sign({ id: newUser._id, role: newUser.role }, JWT_SECRET, { expiresIn: "7d" });

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            data: serializeUser(newUser),
        });

    } catch (error) {
        console.error("Error registering user:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};


// =========================
// LOGIN USER
// =========================
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide email and password",
        });
    }

    try {
        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        // Generate JWT Token
        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: serializeUser(user),
        });

    } catch (error) {
        console.error("Error logging in:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// =========================
// GET CURRENT USER
// =========================
export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({
            success: true,
            data: serializeUser(user),
        });
    } catch (error) {
        console.error("Error fetching current user:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

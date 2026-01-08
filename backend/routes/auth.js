import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// REGISTER
router.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        // Check if user exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ error: "Username already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Handle empty email string to avoid unique constraint violation
        const userData = {
            username,
            password: hashedPassword,
        };

        if (email && email.trim() !== "") {
            userData.email = email;
        }

        const newUser = new User(userData);
        const user = await newUser.save();
        res.status(200).json(user);
    } catch (err) {
        console.log("Signup Error:", err);
        if (err.code === 11000) {
            // Duplicate key error
            if (err.keyPattern.email) {
                return res.status(400).json({ error: "Email already in use" });
            }
            if (err.keyPattern.username) {
                return res.status(400).json({ error: "Username already exists" });
            }
        }
        res.status(500).json({ error: "Server error during signup" });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ error: "User not found!" });

        const validated = await bcrypt.compare(password, user.password);
        if (!validated) return res.status(400).json({ error: "Wrong credentials!" });

        // Generate JWT (using a secret key, preferably from env)
        const secret = process.env.JWT_SECRET || "default_secret_key_change_me";
        const token = jwt.sign({ id: user._id, username: user.username }, secret, { expiresIn: "3d" });

        const { password: userPassword, ...others } = user._doc;
        res.status(200).json({ ...others, token });
    } catch (err) {
        console.log("Login Error:", err);
        res.status(500).json({ error: "Server error during login" });
    }
});

export default router;

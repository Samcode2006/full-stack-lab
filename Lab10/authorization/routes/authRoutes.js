const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const {
    requireAuth,
    authorizeRoles
} = require("../middleware/authMiddleware");
// LOGIN API
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.passwordHash
        );
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }
        req.session.user = {
            id: user._id,
            username: user.username,
            role: user.role
        };
        res.status(200).json({
            message: "Login successful",
            username: user.username,
            role: user.role
        });
    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
});


// ADMIN ROUTE
router.get(
    "/admin",
    requireAuth,
    authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! You have full access."
        });
    }
);
// USER ROUTE
router.get(
    "/user",
    requireAuth,
    authorizeRoles("user", "admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome User! You can view the resources."
        });
    }
);
// LOGOUT API
router.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }
        res.clearCookie("connect.sid");
        res.status(200).json({
            message: "Logout successful"
        });
    });
});
module.exports = router;
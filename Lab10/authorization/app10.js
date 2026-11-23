const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const app = express();
// Middleware to read JSON data
app.use(express.json());
// Configure session
app.use(session({
    secret: process.env.SESSION_SECRET || "labSecretKey123",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: false
    }
}));
// Authentication routes
const roleRoutes = require("./routes/authRoutes");
app.use("/auth", roleRoutes);
// Create sample users
async function createUsers() {
    const users = [
        {
            username: "admin",
            password: "admin123",
            role: "admin"
        },
        {
            username: "rahul",
            password: "rahul123",
            role: "user"
        }
    ];
    for (const item of users) {
        const existingUser = await User.findOne({
            username: item.username
        });
        if (!existingUser) {
            const passwordHash = await bcrypt.hash(
                item.password,
                10
            );
            await User.create({
                username: item.username,
                passwordHash: passwordHash,
                role: item.role
            });
            console.log(item.username + " created successfully");
        }
    }
}
// Connect to MongoDB and start server
async function startServer() {
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/roleDB"
        );
        console.log("Connected to MongoDB");
        await createUsers();
        app.listen(3000, () => {
            console.log(
                "Server running at http://localhost:3000"
            );
        });
    } catch (error) {
        console.log("Server startup error:", error);
    }
}
startServer();
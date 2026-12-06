const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
app.use(express.json());

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"));

// User Schema
const User = mongoose.model("User", {
    username: String,
    passwordHash: String,
    role: String
});

// Create sample users
async function createUsers() {
    const users = [
        { username: "admin", password: "admin123", role: "admin" },
        { username: "rahul", password: "rahul123", role: "user" }
    ];

    for (const u of users) {
        const exists = await User.findOne({ username: u.username });

        if (!exists) {
            const hash = await bcrypt.hash(u.password, 10);

            await User.create({
                username: u.username,
                passwordHash: hash,
                role: u.role
            });
        }
    }
}

// LOGIN
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user || !await bcrypt.compare(password, user.passwordHash)) {
        return res.status(401).send("Invalid username or password");
    }

    req.session.user = {
        username: user.username,
        role: user.role
    };

    res.send("Login successful");
});

// ADMIN ROUTE
app.get("/admin", (req, res) => {
    if (!req.session.user) {
        return res.status(401).send("Please login first");
    }

    if (req.session.user.role !== "admin") {
        return res.status(403).send("Access denied");
    }

    res.send("Welcome Admin! You have full access.");
});

// USER ROUTE
app.get("/user", (req, res) => {
    if (!req.session.user) {
        return res.status(401).send("Please login first");
    }

    res.send("Welcome User! You can view the resources.");
});

// LOGOUT
app.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.send("Logout successful");
    });
});

// START SERVER
async function startServer() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await createUsers();

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

startServer();

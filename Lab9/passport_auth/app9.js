
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
app.use(express.json());

// MongoDB User Schema
const User = mongoose.model("User", new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true }
}));

// Session Configuration
app.use(session({
    secret: process.env.SESSION_SECRET || "mySecret123",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Passport Local Strategy
passport.use(new LocalStrategy(async (username, password, done) => {
    try {
        const user = await User.findOne({ username });
        if (!user)
            return done(null, false, { message: "User not found" });
        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match)
            return done(null, false, { message: "Invalid password" });
        return done(null, user);
    } catch (err) {
        return done(err);
    }
}));

// Store user ID in session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Retrieve user from session
passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (err) {
        done(err);
    }
});

// REGISTER API
app.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;
        const existing = await User.findOne({ username });

        if (existing)
            return res.status(409).json({ message: "Username already exists" });
        const passwordHash = await bcrypt.hash(password, 10);
        await User.create({ username, passwordHash });
        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ message: "Registration failed" });
    }
});

// LOGIN API
app.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) return next(err);
        if (!user)
            return res.status(401).json({ message: info.message });
        req.logIn(user, (err) => {
            if (err) return next(err);
            res.json({
                message: "Login successful",
                username: user.username
            });
        });
    })(req, res, next);
});

// PROTECTED PROFILE API
app.get("/profile", (req, res) => {
    if (!req.isAuthenticated())
        return res.status(401).json({ message: "Please login first" });
    res.json({
        message: "Welcome to your profile",
        username: req.user.username
    });
});

// LOGOUT API
app.post("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.json({ message: "Logout successful" });
    });
});

// Connect MongoDB and Start Server
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/passportDB")
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(process.env.PORT || 3000, () => {
            console.log("Server running on http://localhost:3000");
        });
    })
    .catch(err => console.log("MongoDB error:", err));

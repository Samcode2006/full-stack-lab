
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
app.use(express.json());

// User Schema
const User = mongoose.model("User", new mongoose.Schema({
    username: { type: String, unique: true },
    passwordHash: String
}));

// Session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

// Local Strategy
passport.use(new LocalStrategy(async (username, password, done) => {
    const user = await User.findOne({ username });

    if (!user || !await bcrypt.compare(password, user.passwordHash))
        return done(null, false);

    done(null, user);
}));

// Serialize and Deserialize
passport.serializeUser((user, done) => done(null, user.id));

passport.deserializeUser(async (id, done) => {
    done(null, await User.findById(id));
});

// Register
app.post("/register", async (req, res) => {
    const hash = await bcrypt.hash(req.body.password, 10);
    await User.create({
        username: req.body.username,
        passwordHash: hash
    });
    res.send("Registration successful");
});

// Login
app.post("/login", passport.authenticate("local"), (req, res) => {
    res.send("Login successful");
});

// Protected Profile
app.get("/profile", (req, res) => {
    if (!req.isAuthenticated())
        return res.send("Please login first");

    res.send("Welcome " + req.user.username);
});

// Logout
app.post("/logout", (req, res, next) => {
    req.logout(err => {
        if (err) return next(err);
        res.send("Logout successful");
    });
});

// Connect Database
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(process.env.PORT, () =>
            console.log("Server running on port " + process.env.PORT)
        );
    });

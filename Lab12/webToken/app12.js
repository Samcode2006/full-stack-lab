const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// User Schema
const User = mongoose.model("User", {
    username: String,
    password: String
});

// REGISTER
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        username,
        password: hashedPassword
    });

    await user.save();

    res.send("User registered successfully");
});

// LOGIN
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).send("Invalid username or password");
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.json({
        message: "Login successful",
        token: token
    });
});

// PROTECTED ROUTE
app.get("/profile", (req, res) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).send("Access denied. Token required");
    }

    try {
        const decoded = jwt.verify(
            token.split(" ")[1],
            process.env.JWT_SECRET
        );

        res.json({
            message: "Access granted",
            user: decoded
        });

    } catch (error) {
        res.status(401).send("Invalid or expired token");
    }
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

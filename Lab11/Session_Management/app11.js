
const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.json());

// Session configuration
app.use(session({
    secret: "mySecret123",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60000 }
}));

// Check Login
function checkLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).send("Please login first");
    }
    next();
}

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username !== "rahul" || password !== "rahul123") {
        return res.status(401).send("Invalid username or password");
    }

    req.session.user = username;
    req.session.visits = 0;

    res.send("Login successful");
});

// PROFILE
app.get("/profile", checkLogin, (req, res) => {
    req.session.visits++;

    res.json({
        message: "Welcome to your profile",
        username: req.session.user,
        visits: req.session.visits
    });
});

// LOGOUT
app.post("/logout", checkLogin, (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.send("Logout successful");
    });
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

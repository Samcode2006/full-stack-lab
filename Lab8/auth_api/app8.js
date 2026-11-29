const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());
app.use("/auth", authRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/authDB")
    .then(() => {
        app.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        });
    })
    .catch(error => console.error("MongoDB connection error:", error.message));
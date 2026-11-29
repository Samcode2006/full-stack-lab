const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/authDB")
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
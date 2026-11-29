const express = require("express");
const students = require("./students");
const marks = require("./marks");

const router = express.Router();

router.use("/students", students);
router.use("/marks", marks);

module.exports = router;
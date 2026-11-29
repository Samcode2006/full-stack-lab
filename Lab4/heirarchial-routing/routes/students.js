const express = require("express");
const router = express.Router();

router.get("/", (req, res) => res.send("Students"));
router.get("/:id", (req, res) =>
    res.send(`Student ID: ${req.params.id}`)
);

module.exports = router;
const express = require("express");
const Student = require("../models/student");

const router = express.Router();

//POST - Create new student

router.post("/", async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//GET - Read all the students

router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//PUT - Update student info using studnetId

router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findOneAndUpdate(
            { studentId: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//DELETE - delete a student using studentId

router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({
            studentId: Number(req.params.id)
        });

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

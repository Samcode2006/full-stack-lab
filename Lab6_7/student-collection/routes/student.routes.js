const express = require('express'); 
const Student = require('../models/student');
const router = express.Router();

//POST - Create new student

router.post("/", async(req,res)=> {
    try{
        const student = new Student({
            studentId: req.body.studentId,
            name: req.body.name,
            department: req.body.department,
            age: req.body.age
        });
        const savedStudent = await student.save();
        res.status(201).json({ message:'Student Created Successfully', student:savedStudent});
    } catch(error) {
        res.status(500).json({ message:'Failed student creation', error: error.message});
    }
});


//GET - Read all the students

router.get("/", async(req,res)=> {
    try{
        const students = await Student.find();
        res.status(200).json({ message:'Students retrived', count:students.length, students:students});
    } catch(error) {
        res.status(500).json({ message:'Failed to get', error: error.message});
    }
});

//PUT - Update student info using studnetId

router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findOneAndUpdate(
            { studentId: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true });

        if (!student) 
            return res.status(404).json({message: "Student not found"});
        
        res.status(200).json({ message: "Student updated successfully", student: student});

    } catch (error) {
        res.status(400).json({ message: "Failed to update student", error: error.message});
    }
});


//DELETE - delete a student using studentId

router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({studentId: Number(req.params.id)});
        if (!student) 
            return res.status(404).json({message: "Student not found"});
        
        res.status(200).json({message: "Student deleted successfully",student: student});
    } catch (error) {
        res.status(500).json({message: "Failed to delete student",error: error.message});
    }
});
module.exports = router;

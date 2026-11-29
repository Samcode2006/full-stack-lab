const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
    studentId: {
        type: Number, required: true, unique: true
    },
    name: {
        type: String, required: true
    },
    department: {
        type: String, required: true
    },
    age: {
        type: Number, required: true
    }
});
const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
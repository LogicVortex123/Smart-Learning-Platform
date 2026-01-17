const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


// Save student progress
router.post("/add", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.json({ message: "Progress saved successfully" });
    } catch (err) {
        res.status(500).json({ error: "Error saving data" });
    }
});

// Get all students data
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: "Error fetching data" });
    }
});

module.exports = router;

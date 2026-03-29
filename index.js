const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

// 1. Database Connection
const mongoURI = "mongodb+srv://rajatavabose:Bose%4026@cluster0.i4vild1.mongodb.net/FutureGate?retryWrites=true&w=majority";

mongoose.connect(mongoURI)
    .then(() => console.log("Bhai, Database Connect ho gaya! 🏆"))
    .catch((err) => console.log("Lafda ho gaya Database mein: ", err));

// 2. Student Schema (Naksha)
const studentSchema = new mongoose.Schema({
    name: String,
    fName: String,
    mName: String,
    gPhone: String,
    sPhone: String,
    email: String,
    password: String,
    batch: String,
    batchTiming: String,
    enrollmentID: String
});

const Student = mongoose.model('Student', studentSchema);

// 3. Registration API
app.post('/register', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(201).json({ message: "Student registered successfully! 🎉", student: newStudent });
    } catch (error) {
        res.status(400).json({ message: "Registration failed", error: error.message });
    }
});

// 4. Login API
app.post('/login', async (req, res) => {
    const { name, password, code } = req.body;
    try {
        const student = await Student.findOne({ 
            name: name, 
            password: password, 
            enrollmentID: code 
        });

        if (student) {
            res.status(200).json({ message: "Login Successful! ✅", student });
        } else {
            res.status(401).json({ message: "Bhai, details galat hain! Check enrollment code and password." });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error ho gaya!" });
    }
});

app.listen(PORT, () => console.log(`Server chalu hai: http://localhost:${PORT}`));
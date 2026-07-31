const Student = require('../models/studentModel');

// @desc    Get all students
// @route   GET /api/students
const getStudents = async (req, res) => {
    try {
        const students = await Student.getAll();
        res.status(200).json(students);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching students' });
    }
};

// @desc    Get a single student
// @route   GET /api/students/:id
const getStudent = async (req, res) => {
    try {
        const student = await Student.getById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching student' });
    }
};

// @desc    Register a new student
// @route   POST /api/students
const registerStudent = async (req, res) => {
    const { name, email, age, course } = req.body;

    // Basic validation
    if (!name || !email || !age || !course) {
        return res.status(400).json({ message: 'Please include all fields' });
    }

    try {
        // Check if student already exists by email
        const existingStudent = await Student.findByEmail(email);
        if (existingStudent) {
            return res.status(400).json({ message: 'Student with this email already exists' });
        }

        const newStudentId = await Student.create({ name, email, age, course });
        res.status(201).json({
            message: 'Student registered successfully',
            student: { id: newStudentId, name, email, age, course }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error creating student' });
    }
};

// @desc    Update student
// @route   PUT /api/students/:id
const updateStudent = async (req, res) => {
    const { name, email, age, course } = req.body;
    
    // Basic validation
    if (!name || !email || !age || !course) {
        return res.status(400).json({ message: 'Please include all fields' });
    }

    try {
        const existingStudent = await Student.getById(req.params.id);
        if (!existingStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }
        
        // Ensure email isn't taken by someone else
        const emailCheck = await Student.findByEmail(email);
        if (emailCheck && emailCheck.id !== parseInt(req.params.id)) {
             return res.status(400).json({ message: 'Email is already taken by another student' });
        }

        await Student.update(req.params.id, { name, email, age, course });
        res.status(200).json({
            message: 'Student updated successfully',
            student: { id: parseInt(req.params.id), name, email, age, course }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error updating student' });
    }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
const deleteStudent = async (req, res) => {
    try {
        const existingStudent = await Student.getById(req.params.id);
        if (!existingStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        await Student.delete(req.params.id);
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error deleting student' });
    }
};

module.exports = {
    getStudents,
    getStudent,
    registerStudent,
    updateStudent,
    deleteStudent
};

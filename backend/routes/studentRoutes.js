const express = require('express');
const router = express.Router();
const {
    getStudents,
    getStudent,
    registerStudent,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

router.route('/')
    .get(getStudents)
    .post(registerStudent);

router.route('/:id')
    .get(getStudent)
    .put(updateStudent)
    .delete(deleteStudent);

module.exports = router;

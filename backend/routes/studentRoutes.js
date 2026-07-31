import express from 'express';
const router = express.Router();
import {
    getStudents,
    getStudent,
    registerStudent,
    updateStudent,
    deleteStudent
} from '../controllers/studentController.js';

router.route('/')
    .get(getStudents)
    .post(registerStudent);

router.route('/:id')
    .get(getStudent)
    .put(updateStudent)
    .delete(deleteStudent);

export default router;

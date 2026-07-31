const db = require('../config/db');

const Student = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM students ORDER BY created_at DESC');
        return rows;
    },
    
    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [id]);
        return rows[0];
    },

    create: async (studentData) => {
        const { name, email, age, course } = studentData;
        const [result] = await db.query(
            'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)',
            [name, email, age, course]
        );
        return result.insertId;
    },

    update: async (id, studentData) => {
        const { name, email, age, course } = studentData;
        const [result] = await db.query(
            'UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?',
            [name, email, age, course, id]
        );
        return result.affectedRows;
    },

    delete: async (id) => {
        const [result] = await db.query('DELETE FROM students WHERE id = ?', [id]);
        return result.affectedRows;
    },

    findByEmail: async (email) => {
        const [rows] = await db.query('SELECT * FROM students WHERE email = ?', [email]);
        return rows[0];
    }
};

module.exports = Student;

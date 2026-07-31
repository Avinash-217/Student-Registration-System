import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function setupDatabase() {
    try {
        console.log('Connecting to MySQL server...');
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        console.log('Creating database student_registration...');
        await connection.query('CREATE DATABASE IF NOT EXISTS student_registration');
        console.log('Database created or already exists.');

        console.log('Using student_registration database...');
        await connection.query('USE student_registration');

        console.log('Creating students table...');
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS students (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) NOT NULL UNIQUE,
                age INT NOT NULL,
                course VARCHAR(100) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        await connection.query(createTableQuery);
        console.log('Table students created or already exists.');

        await connection.end();
        console.log('Database setup complete!');
    } catch (error) {
        console.error('Error setting up database:', error);
    }
}

setupDatabase();
